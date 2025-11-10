const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ExpenseHeadSchema = new Schema(
    {
        title: {
            type: String,
            required: false,
        },
        amount: {
            type: Number,
            required: false,
        },
        group: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Group",
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    },
);
module.exports = mongoose.model("ExpenseHead", ExpenseHeadSchema);
