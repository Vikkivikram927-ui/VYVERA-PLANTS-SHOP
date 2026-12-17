import { Router } from "express";
import Users from "../model/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const router =Router()

//creating endpoint for user register
router.post('/signup', async (req, res) => {
    let check = await Users.findOne({ email: req.body.email })
    if (check) {
        return res.status(400).json({ success: false, errors: "existing email id found" })
    }

    let cart = {}
    for (let i = 0; i < 300; i++) {
        cart[i] = 0
    }

       const hashedPassword = await bcrypt.hash(req.body.password, 10)
    const user = new Users({
        name: req.body.username,
        password: hashedPassword,
        email: req.body.email,
        cartData: cart,
    })

    await user.save()

    const data = {
        user: {
            id: user.id
        }
    }

    const token = jwt.sign(data, process.env.JWT_SECRET);
    res.json({ success: true, token })

})

//creating userlogin point 
router.post("/login", async (req, res) => {
    let user = await Users.findOne({ email: req.body.email });
    if (user) {
        const passCompare = await bcrypt.compare(req.body.password, user.password) 
        if (passCompare) {
            const data = {
                user: {
                    id: user.id
                }
            };

            const token = jwt.sign(data, process.env.JWT_SECRET);
            res.json({ success: true, token });
        } else {
            res.json({ success: false, errors: "wrong password" });
        }
    } else {
        res.json({ success: false, errors: "Wrong email id" });
    }
});
// admin login api
// admin login api
router.post("/adminlogin", (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password.trim() : "";
  let role;

  if (email === "demo@example.com" && password === "demo123") {
    role = "demo";
  } else if (
    email === "admin927@gmail.com" &&
    password === "admin1234"
  ) {
    role = "admin";
  } else {
    return res.json({ success: false, message: "Wrong email or password" });
  }

  const token = jwt.sign({ role }, process.env.JWT_SECRET, { expiresIn: "2h" });
  res.json({ success: true, token });
});
export default router