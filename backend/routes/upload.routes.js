import { Router } from "express";
import upload from "../middleware/upload.js"
import adminOnly from "../middleware/adminOnly.js"
import cloudinary from "../config/cloudinary.js" // use your actual path

const router = Router();

router.post('/upload', adminOnly, upload.single('productimage'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: "the file isn't uploaded" })
    }
    try {
        const file = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`
        const result = await cloudinary.uploader.upload(file, { folder: "products" })
        res.json({ success: true, image_URL: result.secure_url })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, message: err.message })
    }
})

export default router