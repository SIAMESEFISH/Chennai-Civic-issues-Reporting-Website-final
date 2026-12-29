import express from "express";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import { createToken, requireRole } from "../middleware/auth.js";
import { validatePassword, validateRequiredFields } from "../utils/validation.js";
import { sendLoginNotification } from "../utils/email.js";

const router = express.Router();

// ==========================================
// 1. ADMIN LOGIN
// ==========================================
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find admin by username
        const admin = await Admin.findOne({ username });

        if (!admin) {
            return res.status(401).json({ 
                success: false, 
                message: "Invalid username or password" 
            });
        }

        const passwordMatches = admin.password.startsWith("$2")
            ? await bcrypt.compare(password, admin.password)
            : admin.password === password;

        if (!passwordMatches) {
            return res.status(401).json({ 
                success: false, 
                message: "Invalid username or password" 
            });
        }

        if (!admin.password.startsWith("$2")) {
            admin.password = await bcrypt.hash(password, 12);
            await admin.save();
        }

        const token = createToken({ id: admin._id.toString(), role: "admin", username: admin.username, wardNumber: admin.wardNumber || "" });

        await sendLoginNotification({ to: admin.email, role: "Admin", name: admin.username }).catch(error => console.error("Login email failed:", error.message));

        res.json({ 
            success: true, 
            message: "Login successful",
            token,
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email,
                wardNumber: admin.wardNumber
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error during login" 
        });
    }
});

// ==========================================
// 2. CREATE ADMIN (First-time setup)
// ==========================================
router.post("/register", async (req, res) => {
    try {
        const { username, password, email, wardNumber, secretCode } = req.body;

        if (secretCode !== process.env.ADMIN_REGISTRATION_SECRET) {
            return res.status(403).json({ success: false, message: "Invalid admin secret code" });
        }

        const missingFields = validateRequiredFields(req.body, ["username", "email", "password", "wardNumber", "secretCode"]);
        if (missingFields.length > 0) {
            return res.status(400).json({ success: false, message: `Missing required fields: ${missingFields.join(", ")}` });
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ success: false, message: passwordError });
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ 
            $or: [{ username }, { email }] 
        });

        if (existingAdmin) {
            return res.status(400).json({ 
                success: false, 
                message: "Admin with this username or email already exists" 
            });
        }

        // Create new admin
        const newAdmin = new Admin({
            username,
            password: await bcrypt.hash(password, 12),
            email,
            wardNumber: wardNumber || ""
        });

        await newAdmin.save();

        res.status(201).json({ 
            success: true, 
            message: "Admin account created successfully",
            admin: {
                id: newAdmin._id,
                username: newAdmin.username,
                email: newAdmin.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error during registration" 
        });
    }
});

// ==========================================
// 3. VERIFY SESSION (CHECK IF LOGGED IN)
// ==========================================
router.get("/verify", requireRole("admin"), async (req, res) => {
    res.json({ success: true, adminId: req.auth.id, role: req.auth.role });
});

// ==========================================
// 4. GET ALL ADMINS (For debugging)
// ==========================================
router.get("/list", requireRole("admin"), async (req, res) => {
    try {
        const admins = await Admin.find().select("-password");
        res.json(admins);
    } catch (error) {
        res.status(500).json({ message: "Error fetching admins" });
    }
});

export default router;
