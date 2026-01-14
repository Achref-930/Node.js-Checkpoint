const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'random-user-123@gmail.com',
    pass: 'abcd 1234 efgh 5678'
  }
});

const mailOptions = {
  from: 'random-user-123@gmail.com',
  to: 'random-user-123@gmail.com',
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

transporter.sendMail(mailOptions, function(error, info) {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
