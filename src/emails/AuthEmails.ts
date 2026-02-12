import { transporter } from "@/config/nodemailer";

interface Iemail {
  email: string;
  name: string;
  token: string;
}

export class AuthEmail {
  static sendConfirmationEmail = async (user: Iemail) => {
    const info = await transporter.sendMail({
      from: "Admin SellSense <admin@sell-sense>",
      to: user.email,
      subject: "Confirm your account",
      text: `Hello ${user.name}, confirm your account`,
      html: `<!DOCTYPE html>
            <html lang="en">
            <head>
            <meta charset="UTF-8">
            <title>Account Confirmation</title>
            <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 500px;
                margin: 20px auto;
                background: #ffffff;
                padding: 20px;
                border-radius: 10px;
                text-align: center;
                box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
            }
            h1 { color: #333; }
            p { color: #555; font-size: 16px; }
            .token {
                font-size: 20px;
                font-weight: bold;
                color: #0088cc;
                background: #f0f8ff;
                padding: 10px;
                border-radius: 5px;
                display: inline-block;
                margin: 10px 0;
                letter-spacing: 2px;
            }
            .footer {
                margin-top: 20px;
                font-size: 12px;
                color: #777;
            }
            </style>
            </head>

            <body>
            <div class="container">
            <h1>Hello, ${user.name}!</h1>

            <p>Thank you for creating an account in <b>SellSense</b>.</p>

            <p>Please follow the link below to confirm your account:</p>

            <a href="${process.env.CLIENT_URL}/auth/confirm-account">Confirm Account</a>
            
            <p>To confirm your account, please use the following verification code:</p>

            <div class="token">${user.token}</div>

            <p>This code will expire in <b>10 minutes</b>.</p>

            <p>If you did not request this account, you can safely ignore this email.</p>

            <p class="footer">SellSense - All rights reserved</p>
            </div>
            </body>
            </html>
            `,
    });

    console.log(info.messageId);
  };

  static sendForgotPasswordEmail = async (user: Iemail) => {
    const info = await transporter.sendMail({
      from: "Admin SellSense <admin@sell-sense>",
      to: user.email,
      subject: "Reset your password",
      text: `Hello ${user.name}, reset your password`,
      html: `<!DOCTYPE html>
            <html lang="en">
            <head>
            <meta charset="UTF-8">
            <title>Account Confirmation</title>
            <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 500px; 
                margin: 20px auto;
                background: #ffffff;
                padding: 20px;
                border-radius: 10px;
                text-align: center;
                box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
            }
            h1 { color: #333; }
            p { color: #555; font-size: 16px; }
            .token {
                font-size: 20px;
                font-weight: bold;
                color: #0088cc;
                background: #f0f8ff;
                padding: 10px;
                border-radius: 5px;
                display: inline-block;
                margin: 10px 0;
                letter-spacing: 2px;
            }
            .footer {
                margin-top: 20px;
                font-size: 12px;
                color: #777;
            }
            </style>
            </head>

            <body>
            <div class="container">
            <h1>Hello, ${user.name}!</h1>

            <p>Forgot your password? Don't worry, you can reset it.</p>

            <p>Please follow the link below to reset your password:</p>

            <a href="${process.env.CLIENT_URL}/auth/reset-password">Reset Password</a>

            <p>To reset your password, please use the following verification code:</p>

            <div class="token">${user.token}</div>

            <p>This code will expire in <b>10 minutes</b>.</p>

            <p>If you did not request this account, you can safely ignore this email.</p>

            <p class="footer">SellSense - All rights reserved</p>
            </div>
            </body>
            </html>
            `,
    });

    console.log(info.messageId);
  };
}
