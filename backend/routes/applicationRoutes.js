import express from "express";
import Application from "../models/Application.js";
import { protect } from "../middleware/authMiddleware.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Enhanced Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "public/uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
  allowedTypes.includes(file.mimetype)
    ? cb(null, true)
    : cb(new Error("Invalid file type"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// Enhanced registration endpoint
router.post("/register", protect, async (req, res) => {
  try {
    const { name, email } = req.body;

    // Validate input
    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and valid email are required",
        field: !name?.trim() ? "name" : "email",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
        field: "email",
      });
    }

    // Check for existing application
    const existingApp = await Application.findOne({ email });

    if (existingApp) {
      return res.status(400).json({
        success: false,
        message:
          existingApp.email === email
            ? "Email already registered"
            : "You already have an application",
        field: existingApp.email === email ? "email" : null,
      });
    }

    // Create and save application
    const application = await Application.create({
      name: name.trim(),
      email: email.trim(),
      userId: req.user.id,
      status: "pending",
      submissionDate: new Date(req.body.submissionDate),
      statusHistory: [
        {
          status: "pending",
          notes: "Application submitted",
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: application,
    });
  } catch (err) {
    console.error("Registration error:", err);
    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: err.message, // Ensure this is included
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }
});

// Enhanced document upload
router.post(
  "/documents",
  protect,
  upload.fields([
    { name: "photograph", maxCount: 1 },
    { name: "signature", maxCount: 1 },
    { name: "marksheet10th", maxCount: 1 },
    { name: "marksheet12th", maxCount: 1 },
    { name: "domicile", maxCount: 1 },
    { name: "income", maxCount: 1 },
    { name: "category", maxCount: 1 },
    { name: "admissionProof", maxCount: 1 },
    { name: "feeStructure", maxCount: 1 },
    { name: "undertaking", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      if (!req.files) {
        return res.status(400).json({
          success: false,
          message: "No files were uploaded",
        });
      }

      // Validate required files
      const requiredFiles = [
        "photograph",
        "signature",
        "marksheet10th",
        "marksheet12th",
        "domicile",
        "income",
        "admissionProof",
        "feeStructure",
        "undertaking",
      ];

      const missingFiles = requiredFiles.filter((f) => !req.files[f]);
      if (missingFiles.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Missing required files: ${missingFiles.join(", ")}`,
        });
      }

      // Process files
      const documents = {};
      Object.entries(req.files).forEach(([field, files]) => {
        documents[field] = `/uploads/${files[0].filename}`;
      });

      // Update application
      const updatedApp = await Application.findOneAndUpdate(
        { userId: req.user.id },
        {
          documents,
          status: "under_review",
          $push: {
            statusHistory: {
              status: "under_review",
              notes: "Documents uploaded for verification",
              changedAt: new Date(),
            },
          },
        },
        { new: true, runValidators: true }
      );

      if (!updatedApp) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }

      return res.json({
        success: true,
        message: "Documents uploaded successfully",
        data: updatedApp,
      });
    } catch (err) {
      console.error("Upload error:", err);
      return res.status(500).json({
        success: false,
        message: "Document upload failed",
        error: process.env.NODE_ENV === "development" ? err.message : undefined,
      });
    }
  }
);

// Get application status
router.get("/status", protect, async (req, res) => {
  try {
    const application = await Application.findOne({ userId: req.user.id });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "No application found",
      });
    }

    return res.json({
      success: true,
      data: {
        status: application.status,
        history: application.statusHistory,
        documents: application.documents,
      },
    });
  } catch (err) {
    console.error("Status check error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to check application status",
    });
  }
});

export default router;
