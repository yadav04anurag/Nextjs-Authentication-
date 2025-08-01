export const verifyEmailTemplate = (token) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify Your Email</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 8px;
        }
        .header {
          text-align: center;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }
        .content {
          padding: 20px 0;
        }
        .button {
          display: inline-block;
          padding: 12px 24px;
          background-color: #007bff;
          color: #fff !important;
          text-decoration: none;
          border-radius: 4px;
          font-weight: bold;
          text-align: center;
        }
        .footer {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          text-align: center;
          color: #777;
          font-size: 0.9em;
        }
        .code-block {
          background-color: #f8f9fa;
          padding: 15px;
          border-radius: 4px;
          overflow: auto;
          font-family: monospace;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Verify Your Email Address</h1>
        </div>
        
        <div class="content">
          <p>Thank you for registering with our service! To complete your registration, please verify your email address by clicking the button below:</p>
          
          <p style="text-align: center; margin: 30px 0;">
            <a href="${process.env.DOMAIN}/api/users/verifyemail?token=${token}" 
               class="button">
              Verify Email Address
            </a>
          </p>
          
          <p>If you're unable to click the button, copy and paste the following URL into your browser:</p>
          
          <div class="code-block">
            ${process.env.DOMAIN}/api/users/verifyemail?token=${token}
          </div>
          
          <p><strong>Important:</strong> This verification link will expire in 24 hours.</p>
          
          <p>If you didn't create an account with us, please ignore this email.</p>
        </div>
        
        <div class="footer">
          <p>This email was sent automatically. Please do not reply to this message.</p>
          <p>&copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const resetPasswordTemplate = (token) => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Reset Your Password</h2>
      <p>We received a request to reset your password. Click the link below to set a new password:</p>
      <p>
        <a href="${process.env.DOMAIN}/users/resetpassword?token=${token}" 
           style="padding: 10px 15px; background-color: #dc3545; color: #fff; text-decoration: none;">
          Reset Password
        </a>
      </p>
      <p>If the button doesn't work, copy and paste this URL into your browser:</p>
      <p>${process.env.DOMAIN}/users/resetpassword?token=${token}</p>
    </div>
  `;
};

