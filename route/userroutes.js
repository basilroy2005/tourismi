var express=require('express');
var router=express.Router();
var userModel=require('../model/user');

//api for signup
router.post('/', async (req, res) => {
    try {
        const { Email, Password } = req.body;
        // Basic validation
        if (!Email || !Password) {
            return res.status(400).send({ message: "Email and Password are required" });
        }
        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(Email)) {
            return res.status(400).send({ message: "Invalid email format" });
        }
        // Check if user already exists
        const existingUser = await userModel.findOne({ Email });
        if (existingUser) {
            return res.status(409).send({ message: "User already exists" });
        }
        await userModel(req.body).save();
        res.status(200).send({ message: "User added successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Something went wrong" });
    }
});

//api for login
router.post('/login', async (req, res) => {
    try {
        const { Email, Password } = req.body;
        if (!Email || !Password) {
            return res.status(400).send({ message: "Email and Password are required" });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(Email)) {
            return res.status(400).send({ message: "Invalid email format" });
        }
        const user = await userModel.findOne({ Email });
        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }
        if (user.Password === Password) {
            return res.status(200).send({ message: `Welcome ${user.role}`, user });
        }
        return res.status(401).send({ message: "Invalid password" });
    } catch (error) {
        res.status(500).send({ message: "Something went wrong" });
    }
});
module.exports=router;