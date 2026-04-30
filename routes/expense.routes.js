import express from "express";
import { createExpense,getExpenseById,getExpenses,updateExpense,deleteExpense } from "../controllers/expense.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post("/create",protect,createExpense)

router.get("/get",protect,getExpenses)

router.get("/get/:id",protect,getExpenseById)

router.put("/update/:id",protect,updateExpense);

router.delete("/delete/:id",protect,deleteExpense)


const expenseRoutes = router;
export default expenseRoutes

