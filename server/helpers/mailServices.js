const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: "mukimsazzad@gmail.com",
    pass: "hzyc pfmv kqlv wnmc"
  },
});


const mailsending = async({ email, subject, otp }) => {
     try {
        await transporter.sendMail({
    from: '"Task Team" <team@taskmanager.com>',
    to: email,
    subject: subject,
    html: otpTemplate(otp),
  });
     } catch (error) {
      console.log("Error while sending mail, error");  
     }
  }

module.exports = { mailsending }