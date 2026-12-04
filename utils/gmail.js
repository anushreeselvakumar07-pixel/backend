const nodemailer = require("nodemailer");

let sendemail=async(email,username)=>{


//Create a transporter
let transporter=await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:'jgox rthm ywnb sjzd'
    }
})


//Compose your message
let messageformat={
    from: 'anushree.s2025it@sece.ac.in', // sender address
    to: email, // list of recipients
    subject: "ACCOUNT CREATION", // subject line
    text: `Hi,${username} your account is craeted successfully`, // plain text body
    html: `<b>Hi,${username} your account is craeted successfully</b>`, // HTML body
  }


//Send the email
transporter.sendMail(messageformat)
console.log("email sent")

}

module.exports=sendemail