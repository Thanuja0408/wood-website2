const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    transporter = nodemailer.createTransport({
      host,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_PORT === '465',
      auth: { user, pass }
    });
  }
  return transporter;
}

/**
 * Send email notification for a new quote request
 */
async function sendQuoteNotification(quote) {
  const recipient = process.env.NOTIFICATION_RECEIVER || process.env.SMTP_USER || 'owner@timbercraft.com';
  const mailClient = getTransporter();

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E6D7C3; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #322010; color: #FAF6F0; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px; letter-spacing: 1px;">TimberCraft Masterworks</h1>
        <p style="margin: 5px 0 0; color: #C87D32; font-weight: bold; font-size: 14px;">NEW QUOTE REQUEST RECEIVED</p>
      </div>
      <div style="padding: 24px; background-color: #FAF6F0; color: #322010;">
        <h3 style="margin-top: 0; border-bottom: 2px solid #D2BA9C; padding-bottom: 8px;">Customer Information</h3>
        <p><strong>Name:</strong> ${quote.customerName}</p>
        <p><strong>Phone:</strong> <a href="tel:${quote.phone}">${quote.phone}</a> | <a href="https://wa.me/${quote.phone.replace(/[^0-9]/g, '')}">WhatsApp</a></p>
        <p><strong>Email:</strong> <a href="mailto:${quote.email}">${quote.email}</a></p>

        <h3 style="border-bottom: 2px solid #D2BA9C; padding-bottom: 8px; margin-top: 20px;">Requested Item Specifications</h3>
        <p><strong>Item:</strong> ${quote.productName || 'Custom Woodwork'}</p>
        <p><strong>Category:</strong> ${quote.category}</p>
        <p><strong>Dimensions:</strong> ${quote.dimensions.width}W × ${quote.dimensions.height}H × ${quote.dimensions.thickness}T (${quote.dimensions.unit})</p>
        <p><strong>Hardwood Choice:</strong> <span style="background-color: #E6D7C3; padding: 2px 8px; border-radius: 4px; font-weight: bold;">${quote.selectedWood}</span></p>
        <p><strong>Finish / Polish:</strong> ${quote.finish}</p>
        <p><strong>Estimated Range:</strong> $${quote.estimatedPrice || 'TBD'}</p>
        <p><strong>Client Notes:</strong> ${quote.extraNotes || 'None'}</p>

        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #D2BA9C; font-size: 12px; color: #7F5E36; text-align: center;">
          Received on ${new Date().toLocaleString()} • Please follow up within 24 business hours.
        </div>
      </div>
    </div>
  `;

  if (!mailClient) {
    console.log('[EmailService Simulation] New Quote Request received for:', quote.customerName, quote.phone, quote.productName);
    return { success: true, simulated: true };
  }

  try {
    const info = await mailClient.sendMail({
      from: `"TimberCraft Studio" <${process.env.SMTP_USER}>`,
      to: recipient,
      subject: `🚨 New Woodwork Quote Request: ${quote.customerName} - ${quote.productName}`,
      html: htmlContent
    });
    console.log('[EmailService] Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[EmailService] Error sending email notification:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Send email notification for a new custom blueprint / design request
 */
async function sendCustomDesignNotification(request) {
  const recipient = process.env.NOTIFICATION_RECEIVER || process.env.SMTP_USER || 'owner@timbercraft.com';
  const mailClient = getTransporter();

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E6D7C3; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #322010; color: #FAF6F0; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">TimberCraft Masterworks</h1>
        <p style="margin: 5px 0 0; color: #C87D32; font-weight: bold; font-size: 14px;">🎨 NEW BESPOKE DESIGN REQUEST</p>
      </div>
      <div style="padding: 24px; background-color: #FAF6F0; color: #322010;">
        <p><strong>Customer:</strong> ${request.customerName}</p>
        <p><strong>Phone:</strong> ${request.phone}</p>
        <p><strong>Email:</strong> ${request.email}</p>
        <p><strong>Item Type:</strong> ${request.itemType}</p>
        <p><strong>Approx Dimensions:</strong> ${request.dimensions || 'Not specified'}</p>
        <p><strong>Preferred Wood:</strong> ${request.preferredWood}</p>
        <p><strong>Budget Range:</strong> ${request.budgetRange}</p>
        <p><strong>Description:</strong></p>
        <blockquote style="background: #E6D7C3; padding: 10px 15px; border-left: 4px solid #C87D32; margin: 10px 0;">
          ${request.description}
        </blockquote>
        ${request.referenceImage ? `<p><strong>Attached Reference File:</strong> <a href="${request.referenceImage}" target="_blank">View Uploaded Attachment</a></p>` : ''}
      </div>
    </div>
  `;

  if (!mailClient) {
    console.log('[EmailService Simulation] Custom Design Request received from:', request.customerName, request.itemType);
    return { success: true, simulated: true };
  }

  try {
    const info = await mailClient.sendMail({
      from: `"TimberCraft Studio" <${process.env.SMTP_USER}>`,
      to: recipient,
      subject: `🎨 Bespoke Custom Wood Design Request: ${request.customerName} (${request.itemType})`,
      html: htmlContent
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[EmailService] Error sending custom design email:', error);
    return { success: false, error: error.message };
  }
}

module.exports = {
  sendQuoteNotification,
  sendCustomDesignNotification
};
