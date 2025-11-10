const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const IncomeSchema = new Schema(
    {
        amount: {
            type: Number,
            required: false,
        },
        head: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "IncomeHead",
        },
        status: {
            type: String,
            required: false,
        },
        group: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Group",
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
module.exports = mongoose.model("Income", IncomeSchema);
