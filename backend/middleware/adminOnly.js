import jwt from "jsonwebtoken"

export default function adminOnly(req, res, next) {
    try {
        const token = req.headers.authorization?.split(" ")[1]
        const { role } = jwt.verify(token, process.env.JWT_SECRET)
        if (role !== "admin") return res.status(403).json({ success: false, message: "Admin access only" })
        next()
    } catch {
        res.status(401).json({ success: false, message: "Please log in" })
    }
}