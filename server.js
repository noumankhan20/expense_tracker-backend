import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.config.js';
import userRoutes from "./routes/user.routes.js"
import expenseRoutes from './routes/expense.routes.js';
dotenv.config();

const app = express()

connectDB();

app.use(cors({
    origin:"http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).send("Expense Tracker API is running")
})

app.use("/api/user",userRoutes)
app.use("/api/expenses",expenseRoutes)


const PORT = process.env.PORT || 5000;

app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`);
})