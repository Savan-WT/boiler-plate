import redisMailFailureTemplate from "../../utils/templates/mails/redisTemplates.js";
import sendEmail from "./mailer.js";

export const sendMailRedisFailureMailAlert = async ({to, errorMessage, redisHost}) => {
  const timestamp = new Date().toString()
  const template = redisMailFailureTemplate({errorMessage, redisHost, timestamp})

  await sendEmail(to, template.subject, template.text, template.html);
};