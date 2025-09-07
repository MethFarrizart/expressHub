import User from "../models/Users.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

export const register = async (req, res) => {
    try{
        const {username, password} = req.body;

        const salt = 10
        const hashPW = await bcrypt.hash(password, salt)

        const userData = new User({username, password: hashPW })

        // generate token
        // const token = jwt.sign({ id: userData._id, username: userData.username }, process.env.JWT_SECRET_KEY, {
        // expiresIn: process.env.JWT_EXPIRES_IN,
        // });

        await userData.save()

        return res.status(200).json({
            data: userData,
            // token: token,
            message: "User Register Successfully"
        })
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const log_in = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        
        const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES_IN,
        });

        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}