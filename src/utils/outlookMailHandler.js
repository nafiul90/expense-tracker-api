const axios = require("axios");

// Function to get an access token using the Client Credentials Flow
async function getAccessToken() {
	try {
		const tokenResponse = await axios.post(
			`https://login.microsoftonline.com/${process.env.TENANT_ID}/oauth2/v2.0/token`,
			new URLSearchParams({
				client_id: process.env.MS_CLIENT_ID,
				client_secret: process.env.MS_CLIENT_SECRET,
				scope: "https://graph.microsoft.com/.default", // Permission scope
				grant_type: "client_credentials", // Client Credentials Flow
			}).toString(),
			{
				headers: {
					"Content-Type": "application/x-www-form-urlencoded",
				},
			}
		);
		return tokenResponse.data.access_token;
	} catch (error) {
		console.error("Error fetching access token:", error.response.data);
	}
}

// Example to send an email using the access token
exports.sendOutlookMail = async (content, to, subject) => {
	const accessToken = await getAccessToken();
	const userId = "info@urelaa.com";
	const url = `https://graph.microsoft.com/v1.0/users/${userId}/sendMail`;

	try {
		const emailData = {
			message: {
				subject,
				body: {
					contentType: "HTML",
					content: content,
				},
				toRecipients: [
					{
						emailAddress: {
							address: to,
						},
					},
				],
				from: {
					emailAddress: {
						name: "Urelaa Soft Ltd.",
						address: "info@urelaa.com",
					},
				},
			},
		};
		const response = await axios.post(url, emailData, {
			headers: {
				Authorization: `Bearer ${accessToken}`,
				"Content-Type": "application/json",
			},
		});

		console.log("Email sent successfully:", response.status);
	} catch (error) {
		console.error(
			"Error sending email:",
			error.response ? error.response.data : error.message
		);
	}
};

exports.getWelcomeMessage = (data) => {
	return `
<table cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f4f4f4; padding: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
          <tr>
            <td style="text-align: center;">
              <h1 style="color: #34495e; font-size: 24px; margin-bottom: 20px;">Welcome to Urelaa Soft Ltd.</h1>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5; padding-bottom: 20px;">
              <p>Hello ${data.fullName ?? data.customerName},</p>
              <p>Thank you for reaching out to us! We have received your inquiry, and one of our team members will get back to you shortly.</p>
              <p>At Urelaa Soft Ltd., we are committed to providing the best software solutions to help your business grow. We look forward to assisting you with your needs.</p>
              <p>In the meantime, feel free to explore our website to learn more about our services:</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; padding-bottom: 20px;">
              <a href="https://urelaa.com" style="display: inline-block; background-color: #6924ff; color: white; padding: 10px 20px; text-decoration: none; font-size: 16px; border-radius: 4px;">Visit Our Website</a>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5;">
              <p>If you have any questions, please don't hesitate to contact us at <a href="mailto:info@urelaa.com" style="color: #3498db; text-decoration: none;">info@urelaa.com</a>.</p>
              <p>Best regards,<br>Urelaa Soft Ltd.</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; color: #bdc3c7; font-size: 12px; padding-top: 20px;">
              <p>&copy; 2025 Urelaa Soft Ltd. All rights reserved.</p>
              <p>Urelaa Soft Ltd., Bangladesh | <a href="https://urelaa.com" style="color: #3498db; text-decoration: none;">urelaa.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;
};

exports.notificationMessageForServiceEnquiry = (data) => {
	return `
<table cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f4f4f4; padding: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
          <tr>
            <td style="text-align: center;">
              <h1 style="color: #34495e; font-size: 24px; margin-bottom: 20px;">A new customer contact for a service enquiry from Urelaa website.</h1>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5; padding-bottom: 20px;">
              <p>Customer name: ${data.customerName}</p>
              <p>Company name: ${data.companyName}</p>
              <p>Phone number: ${data.phone}</p>
              <p>Email: ${data.email}</p>
              <p>Service type: ${data.serviceName}</p>
              <p>Description: ${data.description}</p>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5;">
              <p>If you have any questions, please don't hesitate to contact us at <a href="mailto:info@urelaa.com" style="color: #3498db; text-decoration: none;">info@urelaa.com</a>.</p>
              <p>Best regards,<br>Urelaa Soft Ltd.</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; color: #bdc3c7; font-size: 12px; padding-top: 20px;">
              <p>&copy; 2025 Urelaa Soft Ltd. All rights reserved.</p>
              <p>Urelaa Soft Ltd., Bangladesh | <a href="https://urelaa.com" style="color: #3498db; text-decoration: none;">urelaa.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;
};

exports.notificationMessageForContact = (data) => {
	return `
<table cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f4f4f4; padding: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
          <tr>
            <td style="text-align: center;">
              <h1 style="color: #34495e; font-size: 24px; margin-bottom: 20px;">A new customer contact by the contact form of Urelaa website.</h1>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5; padding-bottom: 20px;">
              <p>Customer name: ${data.fullName}</p>
              <p>Phone number: ${data.phoneNo}</p>
              <p>Email: ${data.email}</p>
              <p>Address: ${data.address}</p>
              <p>City: ${data.city}</p>
              <p>Message: ${data.message}</p>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5;">
              <p>If you have any questions, please don't hesitate to contact us at <a href="mailto:info@urelaa.com" style="color: #3498db; text-decoration: none;">info@urelaa.com</a>.</p>
              <p>Best regards,<br>Urelaa Soft Ltd.</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; color: #bdc3c7; font-size: 12px; padding-top: 20px;">
              <p>&copy; 2025 Urelaa Soft Ltd. All rights reserved.</p>
              <p>Urelaa Soft Ltd., Bangladesh | <a href="https://urelaa.com" style="color: #3498db; text-decoration: none;">urelaa.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;
};

exports.getThankYouMessageForComment = (data) => {
	return `
<table cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f4f4f4; padding: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
          <tr>
            <td style="text-align: center;">
              <h1 style="color: #34495e; font-size: 24px; margin-bottom: 20px;">Welcome to Urelaa Soft Ltd.</h1>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5; padding-bottom: 20px;">
              <p>Hello ${data.name},</p>
              <p>We truly appreciate you taking the time to leave a comment on our blog post, "<a href="https://urelaa.com/blogs/${data.blog?.slug ?? "#"}">${data.blog?.title}</a>". Your insights and engagement mean a lot to us.</p>
              <p>At Urelaa Soft Ltd., we strive to create content that is valuable and informative, and your feedback helps us improve and keep delivering relevant topics. If you have any more thoughts or questions, feel free to share them—we’d love to continue the conversation!</p>
              <p>Once again, thank you for being part of our community. We hope to see you again soon!</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; padding-bottom: 20px;">
              <a href="https://urelaa.com" style="display: inline-block; background-color: #6924ff; color: white; padding: 10px 20px; text-decoration: none; font-size: 16px; border-radius: 4px;">Visit Our Website</a>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5;">
              <p>If you have any questions, please don't hesitate to contact us at <a href="mailto:info@urelaa.com" style="color: #3498db; text-decoration: none;">info@urelaa.com</a>.</p>
              <p>Best regards,<br>Urelaa Soft Ltd.</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; color: #bdc3c7; font-size: 12px; padding-top: 20px;">
              <p>&copy; 2025 Urelaa Soft Ltd. All rights reserved.</p>
              <p>Urelaa Soft Ltd., Bangladesh | <a href="https://urelaa.com" style="color: #3498db; text-decoration: none;">urelaa.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;
};

exports.notificationMessageForComment = (data) => {
	return `
<table cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f4f4f4; padding: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td>
        <table cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
          <tr>
            <td style="text-align: center;">
              <h1 style="color: #34495e; font-size: 24px; margin-bottom: 20px;">A user has commented on a blog Urelaa website.</h1>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5; padding-bottom: 20px;">
              <p>Blog: <a href="https://urelaa.com/blogs/${data.blog?.slug ?? "#"}">${data.blog?.title}</a></p>
              <p>Name: ${data.name}</p>
              <p>Email: ${data.email}</p>
              <p>Comment: ${data.message}</p>
              <p>Reply of: ${data.replyOf ?? "None"}</p>
            </td>
          </tr>
          <tr>
            <td style="color: #7f8c8d; font-size: 16px; line-height: 1.5;">
              <p>If you have any questions, please don't hesitate to contact us at <a href="mailto:info@urelaa.com" style="color: #3498db; text-decoration: none;">info@urelaa.com</a>.</p>
              <p>Best regards,<br>Urelaa Soft Ltd.</p>
            </td>
          </tr>
          <tr>
            <td style="text-align: center; color: #bdc3c7; font-size: 12px; padding-top: 20px;">
              <p>&copy; 2025 Urelaa Soft Ltd. All rights reserved.</p>
              <p>Urelaa Soft Ltd., Bangladesh | <a href="https://urelaa.com" style="color: #3498db; text-decoration: none;">urelaa.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;
};
