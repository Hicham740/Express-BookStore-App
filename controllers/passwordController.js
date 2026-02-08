const asyncHandler = require('express-async-handler');
const {User, validateChangePassword} = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');



/**  @desc Render forget password view
*  @route /password/forget-password
*  @methode GET
*  @access  Public
*/
const getForgetPasswordView = asyncHandler(
    async (req ,res) =>{
        res.render("forget-password");
    }
);

/**  @desc Send forget password link
*  @route /password/forget-password
*  @methode POST
*  @access  Public
*/


const sendForgetPasswordLink= asyncHandler(
    async (req ,res) =>{
        const user = await User.findOne({email: req.body.email});
        if(!user){
            return res.status(404).json
        }

        const secret = user.password + process.env.JWT_SECRET
        const token = jwt.sign(
            {
                email: user.email,
                id: user._id
            },
            secret,
            {expiresIn: '15m'}
        );

        const resetLink = `http://localhost:5000/password/reset-password/${user._id}/${token}`;

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Password Reset Link',
            html: `<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(error);
                res.status(500).json({ message: 'Error sending email' });
            }else {
                console.log('Email sent: ' + info.response);
                 res.render("check-email");  
            }

           
        });

       }
);

/**  @desc Get reset password view
*  @route /password/forget-password
*  @methode POST
*  @access  Public
*/


const getResetPasswordView= asyncHandler(
    async (req ,res) =>{
        const user = await User.findOne({_id: req.params.id});
        if(!user){
            return res.status(404).json
        }

        const secret = user.password + process.env.JWT_SECRET
        try {
            jwt.verify(req.params.token, secret);
            res.render("reset-password", {email: user.email });

        } catch (error) {
            console.log(error);
            return res.status(400).json({message: "Invalid or expired token"});
        }

       
       }
);

/**  @desc reset password the password
*  @route /password/forget-password
*  @methode POST
*  @access  Public
*/


const ResetPasswordView= asyncHandler(
    async (req ,res) =>{
        const {error} = validateChangePassword(req.body);
        if(error){
            return res.status(400).json({message: error.details[0].message});
        }
        const user = await User.findOne({_id: req.params.id});
        if(!user){
            return res.status(404).json
        }

        const secret = user.password + process.env.JWT_SECRET
        try {
            jwt.verify(req.params.token, secret);

            const salt = await bcrypt.genSalt(10) ;
            
            user.password = await bcrypt.hash(req.body.password ,salt );
            await user.save();

            res.render("success-password", {email: user.email });

        } catch (error) {
            console.log(error);
            return res.status(400).json({message: "Invalid or expired token"});
        }

       
       }
);


module.exports = { 
    getForgetPasswordView ,
    sendForgetPasswordLink,
    getResetPasswordView,
    ResetPasswordView
};