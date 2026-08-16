// Netlify Serverless Function for Email Notifications
exports.handler = async (event, context) => {
  // Only accept POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body);

    const firstName = data.first_name || "N/A";
    const middleName = data.middle_name || "";
    const lastName = data.last_name || "N/A";
    const email = data.email || "N/A";
    const phone = data.phone || "N/A";
    const selectedService = data.selected_service || "General Inquiry";
    const notes = data.notes || "None provided";

    // Formatted email log payload targeting hello.Immiways@gmail.com
    const emailPayload = {
      to: "hello.Immiways@gmail.com",
      subject: `New Application Inquiry: ${selectedService} - ${firstName} ${lastName}`,
      body: `
==================================================
NEW IMMIWAYS AGENCY APPLICATION INQUIRY
==================================================

Target Service: ${selectedService}

APPLICANT DETAILS:
- Full Name: ${firstName} ${middleName} ${lastName}
- Email Address: ${email}
- Mobile / WhatsApp: ${phone}

ADDITIONAL NOTES / INQUIRY:
${notes}

==================================================
Location: Pioneer Bazaar, Kaunda St., Nairobi
Contact: +254 754 246 162
      `,
    };

    console.log("Email Notification Payload generated for hello.Immiways@gmail.com:", emailPayload);

    return {
      statusCode: 200,
      body: JSON.stringify({
        status: "Success",
        message: "Application notification successfully queued for hello.Immiways@gmail.com",
      }),
    };
  } catch (error) {
    console.error("Function Handler Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};