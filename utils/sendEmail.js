
import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, text }) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: "adelle.kautzer11@ethereal.email",
      pass: "N7pfHRwXvX2qsygwvc",
    },
  });

  const info = await transporter.sendMail({
    from: `"E-Commerce App" <adelle.kautzer11@ethereal.email>`,
    to,
    subject,
    text,
  });

  console.log("Email sent: %s", info.messageId);  
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

export default sendEmail; // ✅ default export








