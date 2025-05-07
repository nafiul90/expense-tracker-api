const axios = require("axios")

exports.sendForgetPasswordMail = async (user, authCode, token) => {
    const message = {
        from: "urelaa.info@gmail.com",
        to: user.email,
        subject: "Reset password for AI. URELAA",
        text: `Hello ${user.fullName}, click the link bellow to reset your password.`,
        html: `<a href = 'https://ai.urelaa.com/reset-password?authCode=${authCode}'><h2>Click here to reset password</h2></a>`
    }
    const result = await sendMail(message, token)
    return result
}

const sendMail = async (message, token) => {
    try {
        const res = await axios.post(
            "https://api.ai.urelaa.com/mail-service/send-mail",
            { message },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        return res.data
    } catch (err) {
        console.log(err)
        return err
    }
}
