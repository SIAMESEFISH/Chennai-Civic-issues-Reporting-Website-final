import express from "express";
import Worker from "../models/Worker.js";
import Complaint from "../models/Complaint.js";
import multer from "multer";
import bcrypt from "bcryptjs";
import { uploadImageBuffer } from "../utils/cloudinary.js";
import { createToken, requireRole } from "../middleware/auth.js";
import { validatePassword, validateRequiredFields } from "../utils/validation.js";
import { sendLoginNotification } from "../utils/email.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  }
});

// ================================
// ADMIN: CREATE WORKER (Registration)
// ================================
router.post("/register", requireRole("admin"), async (req, res) => {
  try {
    const { name, email, password, phone, assignedWard, specialization } = req.body;

    const missingFields = validateRequiredFields(req.body, ["name", "email", "password", "phone", "assignedWard", "specialization"]);
    if (missingFields.length > 0) {
      return res.status(400).json({ success: false, message: `Missing required fields: ${missingFields.join(", ")}` });
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      return res.status(400).json({ success: false, message: passwordError });
    }

    // Check if worker email already exists
    const normalizeWard = value => String(value || "").replace(/[^0-9]/g, "");
    if (normalizeWard(req.auth.wardNumber) !== normalizeWard(assignedWard)) {
      return res.status(403).json({ success: false, message: "Worker ward must match the admin ward" });
    }

    const existingWorker = await Worker.findOne({ email });
    if (existingWorker) {
      return res.status(400).json({ message: "Worker email already exists" });
    }

    // Generate unique worker ID
    const workerCount = await Worker.countDocuments();
    const workerId = `WKR-${String(workerCount + 1).padStart(4, '0')}`;

    const worker = new Worker({
      workerId,
      name,
      email,
      password: await bcrypt.hash(password, 12),
      phone,
      assignedWard,
      specialization: specialization || "General"
    });

    await worker.save();
    res.json({ 
      message: "Worker registered successfully", 
      workerId: worker.workerId,
      worker: {
        workerId: worker.workerId,
        name: worker.name,
        email: worker.email,
        assignedWard: worker.assignedWard
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ================================
// WORKER LOGIN
// ================================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const worker = await Worker.findOne({ email });
    
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    const passwordMatches = worker.password.startsWith("$2")
      ? await bcrypt.compare(password, worker.password)
      : worker.password === password;

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid password" });
    }

    if (!worker.isActive) {
      return res.status(403).json({ message: "Worker account is deactivated" });
    }

    if (!worker.password.startsWith("$2")) {
      worker.password = await bcrypt.hash(password, 12);
      await worker.save();
    }

    const token = createToken({ id: worker.workerId, role: "worker", email: worker.email, wardNumber: worker.assignedWard });

    await sendLoginNotification({ to: worker.email, role: "Worker", name: worker.name }).catch(error => console.error("Login email failed:", error.message));

    res.json({
      message: "Login successful",
      token,
      worker: {
        workerId: worker.workerId,
        name: worker.name,
        email: worker.email,
        assignedWard: worker.assignedWard,
        specialization: worker.specialization,
        tasksCompleted: worker.tasksCompleted,
        tasksInProgress: worker.tasksInProgress
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ================================
// GET ALL WORKERS (Admin Only)
// ================================
router.get("/", requireRole("admin"), async (req, res) => {
  try {
    const normalizeWard = value => String(value || "").replace(/[^0-9]/g, "");
    const adminWard = normalizeWard(req.auth.wardNumber);
    const workers = await Worker.find().sort({ createdAt: -1 });
    const wardWorkers = workers.filter(worker => normalizeWard(worker.assignedWard) === adminWard);
    res.json(wardWorkers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// GET WORKER BY ID
// ================================
router.get("/:workerId", requireRole("admin", "worker"), async (req, res) => {
  try {
    if (req.auth.role === "worker" && req.auth.id !== req.params.workerId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const worker = await Worker.findOne({ workerId: req.params.workerId });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }
    res.json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// GET WORKER'S ASSIGNED TASKS
// ================================
router.get("/:workerId/tasks", requireRole("worker", "admin"), async (req, res) => {
  try {
    const { workerId } = req.params;

    if (req.auth.role === "worker" && req.auth.id !== workerId) {
      return res.status(403).json({ message: "Access denied" });
    }
    
    const worker = await Worker.findOne({ workerId });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    // Security: Only get tasks assigned to this worker
    // We check wardNumber OR area to match worker's assigned ward for backward compatibility
    const tasks = await Complaint.find({
      "assignedTo.workerId": workerId
    }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// UPDATE WORKER STATUS (Admin Only)
// ================================
router.put("/:workerId", requireRole("admin"), async (req, res) => {
  try {
    const { isActive, assignedWard, specialization } = req.body;
    
    const normalizeWard = value => String(value || "").replace(/[^0-9]/g, "");
    const existingWorker = await Worker.findOne({ workerId: req.params.workerId });
    if (!existingWorker || normalizeWard(existingWorker.assignedWard) !== normalizeWard(req.auth.wardNumber)) {
      return res.status(403).json({ success: false, message: "This worker belongs to another admin ward" });
    }
    if (normalizeWard(assignedWard) !== normalizeWard(req.auth.wardNumber)) {
      return res.status(403).json({ success: false, message: "Worker ward must match the admin ward" });
    }

    const worker = await Worker.findOneAndUpdate(
      { workerId: req.params.workerId },
      { isActive, assignedWard, specialization },
      { new: true }
    );

    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    res.json({ message: "Worker updated successfully", worker });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================
// WORKER: UPDATE TASK PROGRESS
// ================================
router.put("/tasks/:complaintId/progress", requireRole("worker"), upload.single("resolvedImage"), async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { workerId, status, workerNotes } = req.body;

    const complaint = await Complaint.findOne({ complaintId });
    if (!complaint) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Security: Verify worker identity and assignment
    if (req.auth.id !== workerId || complaint.assignedTo?.workerId !== workerId) {
      return res.status(403).json({ message: "Unauthorized: Task not assigned to you" });
    }

    const worker = await Worker.findOne({ workerId });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    // Update task progress
    if (status === "In Progress" && !complaint.workProgress.startedAt) {
      complaint.workProgress.startedAt = new Date();
    }

    if (status === "Resolved") {
      if (!req.file && !complaint.workProgress?.resolvedImage) {
        return res.status(400).json({ message: "Resolved photo is required before completing the task" });
      }

      complaint.workProgress.completedAt = new Date();
      if (req.file) {
        complaint.workProgress.resolvedImage = await uploadImageBuffer(
          req.file.buffer,
          "chennai-civic/resolved"
        );
        complaint.workProgress.resolvedImageUploadedAt = new Date();
      }
      complaint.workProgress.userVerification = {
        verified: false,
        verifiedAt: null,
        verifiedByUserId: "",
        verifiedByName: "",
        note: ""
      };
      worker.tasksCompleted += 1;
      worker.tasksInProgress = Math.max(0, worker.tasksInProgress - 1);
      await worker.save();
    } else if (status === "In Progress" && complaint.status === "Pending") {
      worker.tasksInProgress += 1;
      await worker.save();
    }

    complaint.status = status;
    complaint.workProgress.workerNotes = workerNotes || complaint.workProgress.workerNotes;
    
    await complaint.save();

    res.json({ 
      message: "Task updated successfully", 
      complaint 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ================================
// DELETE WORKER (Admin Only)
// ================================
router.delete("/:workerId", requireRole("admin"), async (req, res) => {
  try {
    const normalizeWard = value => String(value || "").replace(/[^0-9]/g, "");
    const existingWorker = await Worker.findOne({ workerId: req.params.workerId });
    if (!existingWorker || normalizeWard(existingWorker.assignedWard) !== normalizeWard(req.auth.wardNumber)) {
      return res.status(403).json({ success: false, message: "This worker belongs to another admin ward" });
    }

    const worker = await Worker.findOneAndDelete({ workerId: req.params.workerId });
    
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    // Unassign all tasks from this worker
    await Complaint.updateMany(
      { "assignedTo.workerId": req.params.workerId },
      { $set: { "assignedTo": { workerId: null, workerName: null, assignedAt: null, assignedBy: null } } }
    );

    res.json({ message: "Worker deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
