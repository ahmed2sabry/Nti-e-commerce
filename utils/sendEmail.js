import nodemailer from "nodemailer";
import { emailTemplate } from "./emailTemplate.js";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: "eng027170@gmail.com",
    pass: "epzh fxtt kkfl qphs",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export const sendMail = async (email) => {
  const info = await transporter.sendMail({
    from: '"NTIG13" <eng027170@gmail.com>',

    to: email,

    subject: "Hello ✔",
    text: "Hello world?",
    html: emailTemplate(email),
  });

  console.log("Message sent:", info.messageId);
};
