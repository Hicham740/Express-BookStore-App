const express = require ('express');
const router = express.Router();
const { getForgetPasswordView ,sendForgetPasswordLink ,getResetPasswordView , ResetPasswordView} = require('../controllers/passwordController');

// /password/forget-password
router.route('/forget-password').get(getForgetPasswordView)
                                .post(sendForgetPasswordLink);


// /password/reset-password/:id/:token
router.route('/reset-password/:id/:token').get(getResetPasswordView)
                                          .post(ResetPasswordView);

module.exports= router;