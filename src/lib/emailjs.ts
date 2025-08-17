// EmailJS integration for frontend-only email sending
import emailjs from "@emailjs/browser";

export async function sendSummaryEmailJS(
  emails: string[],
  subject: string,
  content: string,
  userId: string,
  serviceId: string,
  templateId: string
) {
  // EmailJS expects a template with variables: emails, subject, content
  const templateParams = {
    emails: emails.join(", "),
    subject,
    content,
  };
  await emailjs.send(serviceId, templateId, templateParams, userId);
}
