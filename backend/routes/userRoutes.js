import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { createToken, requireRole } from "../middleware/auth.js";
import { validatePassword, validateRequiredFields } from "../utils/validation.js";
import { sendLoginNotification } from "../utils/email.js";

const router = express.Router();

// ==========================================
// 1. USER REGISTRATION
// ==========================================
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, phone, address, wardNumber } = req.body;

        const missingFields = validateRequiredFields(req.body, ["name", "email", "password", "phone", "address", "wardNumber"]);
        if (missingFields.length > 0) {
            return res.status(400).json({ success: false, message: `Missing required fields: ${missingFields.join(", ")}` });
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ success: false, message: passwordError });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ 
                success: false, 
                message: "Email already registered. Please login instead." 
            });
        }

        // Create new user
        const newUser = new User({
            name,
            email,
            password: await bcrypt.hash(password, 12),
            phone: phone || "",
            address: address || "",
            wardNumber: wardNumber || ""
        });

        await newUser.save();

        res.status(201).json({ 
            success: true, 
            message: "Registration successful! You can now login.",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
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
// 2. USER LOGIN
// ==========================================
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: "Invalid email or password" 
            });
        }

        const passwordMatches = user.password.startsWith("$2")
            ? await bcrypt.compare(password, user.password)
            : user.password === password;

        if (!passwordMatches) {
            return res.status(401).json({ 
                success: false, 
                message: "Invalid email or password" 
            });
        }

        if (!user.password.startsWith("$2")) {
            user.password = await bcrypt.hash(password, 12);
            await user.save();
        }

        const token = createToken({ id: user._id.toString(), role: "user", email: user.email });

        await sendLoginNotification({ to: user.email, role: "User", name: user.name }).catch(error => console.error("Login email failed:", error.message));

        res.json({ 
            success: true, 
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                wardNumber: user.wardNumber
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
// 3. GET USER PROFILE
// ==========================================
router.get("/profile/:userId", requireRole("user"), async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select("-password");
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Error fetching user profile" 
        });
    }
});

// ==========================================
// 4. GET ALL USERS (For debugging)
// ==========================================
router.get("/list", requireRole("admin"), async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users" });
    }
});

export default router;
