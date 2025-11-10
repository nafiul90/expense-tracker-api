const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const GroupSchema = new Schema(
    {
        title: {
            type: String,
            required: false,
        },
        description: {
            type: String,
            required: false,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    },
);
module.exports = mongoose.model("Group", GroupSchema);
