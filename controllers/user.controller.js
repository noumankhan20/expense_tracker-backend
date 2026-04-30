import User from "../models/user.model.js"
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
    try {
        const { name, email, password, username } = req.body;

        if (!name || !email || !password || !username) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "User already registered with this email" });
        }

        const existingUsername = await User.findOne({ username});
        if (existingUsername){
            return res.status(409).json({message:"Username already taken"})
        }

        await User.create({
            name,
            email,
            password,
            username
        });

        res.status(201).json({ message: "User registered successfully" })
    }
    catch (error) {
        console.error("Error registering user", error);
        res.status(500).json({ message: "Internal server error" })

    }
}

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username & password are required" });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "7d" }
        );
        console.log("SECRET:", process.env.JWT_SECRET_KEY);
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
            }
        });

    } catch (error) {
        console.error("Error logging in user", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      user,
    });

  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export { registerUser,loginUser,getMe }