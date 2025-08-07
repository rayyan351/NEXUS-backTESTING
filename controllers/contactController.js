const Contact = require('../models/Contact');
const sendEmail = require('../utils/sendEmail');

exports.submitContactForm = async (req, res) => {
  const { name, email, social, message } = req.body;

  try {
    // Save to database
    const contact = new Contact({ name, email, social, message });
    await contact.save();

    // Admin Notification
    const adminMsg = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Social URL:</strong> ${social}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `;

    await sendEmail(process.env.ADMIN_EMAIL, '📥 New Contact Submission', adminMsg);

    // Auto-reply to User
    const userReply = `
      <div style="background-color:#0b1120;padding:30px;border-radius:12px;color:#cbd5e1;font-family:sans-serif;">
        <h2 style="color:#00aeef;">Thanks for Reaching Out!</h2>
        <p>Hi ${name},</p>
        <p>We’ve received your message and will get back to you shortly. Our team is thrilled to connect with you.</p>
        <p style="margin-top:30px;">Stay awesome,<br><span style="color:#a44de4;">Nexus Infinity Tech</span></p>
      </div>
    `;

    await sendEmail(email, 'Thank you for contacting Nexus Infinity Tech!', userReply);

    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Contact Form Error:', err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
};
