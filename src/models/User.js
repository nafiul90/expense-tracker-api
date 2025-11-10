const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const UserSchema = new Schema(
    {
        email: String,
        password: String,
        fullName: String,
        salt: String,
        phone: String,
        type: String,
        forgetPassAuthCode: String,
        role: String,
        group: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Group",
        },
    },
    {
        toJSON: {
            transform(doc, ret) {
                delete ret.password;
                delete ret.salt;
                delete ret.__v;
            },
        },
        timestamps: true,
    },
);

module.exports = mongoose.model("User", UserSchema);
