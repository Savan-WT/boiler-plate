import openSearchMailFailureTemplate from "../../utils/templates/mails/openSearchTemplates.js" 
import sendEmail from "./mailer.js";

export const sendMailOpenSearchFailureAlert = async ({to, errorMessage, opensearchHost}) => {
  const timestamp = new Date().toString()
  const template = openSearchMailFailureTemplate({errorMessage, opensearchHost, timestamp})

  await sendEmail(to, template.subject, template.text, template.html);
};
