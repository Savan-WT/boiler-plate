import databaseMailFailureTemplate from "../../utils/templates/mails/databaseTemplates.js";
import sendEmail from "./mailer.js";

export const sendMailDBFailureAlert = async ({to, errorMessage, dbHost, dbDialect, dbName}) => {
    const timestamp = new Date().toString()
    const template = databaseMailFailureTemplate({errorMessage, timestamp, dbName, dbDialect, dbHost})

    await sendEmail(to, template.subject, template.text, template.html);
    
  };