const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ExpenseSchema = new Schema(
    {
        amount: {
            type: Number,
            required: false,
        },
        head: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ExpenseHead",
        },
        status: {
            type: String,
            required: false,
        },
        group: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Group",
        },
        expenseBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        note: {
            type: String,
            required: false,
        },
        date: {
            type: Date,
            required: false,
        },
    },
    {
        timestamps: true,
    },
);
module.exports = mongoose.model("Expense", ExpenseSchema);
