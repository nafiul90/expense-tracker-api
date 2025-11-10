const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const IncomeHeadSchema = new Schema(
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
    },
    {
        timestamps: true,
    },
);
module.exports = mongoose.model("IncomeHead", IncomeHeadSchema);
