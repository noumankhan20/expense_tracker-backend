import Expense from "../models/expense.model.js";

const createExpense = async (req,res) =>{
    try {
        const {title,amount,date,description} = req.body;
    
        if (!title || !amount || !date) {
            return res.status(400).json({message:"Title, amount and date are required"})
        }
        await Expense.create({
            user:req.user.id,
            title,
            amount,
            date,
            description
        })
        res.status(201).json({message:"Expense created successfully"})
    } catch (error) {
        res.status(500).json({message:"Internal server error"})
    }

}

const getExpenses = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const expenses = await Expense.find({ user: req.user._id })
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Expense.countDocuments({ user: req.user._id });

    res.json({
      expenses,
      page,
      totalPages: Math.ceil(total / limit),
      total
    });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(expense);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const { title, amount, date, description } = req.body;

    if (title) expense.title = title.trim();
    if (amount) {
      if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
      }
      expense.amount = amount;
    }
    if (date) expense.date = date;
    if (description) expense.description = description;

    await expense.save();

    res.json({
      message: "Expense updated",
      expense
    });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
};


export {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense
}