import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;

export const sendSlackAlert = async (message) => {
  if (!SLACK_WEBHOOK_URL) return;

  try {
    const innerRes = await axios.post(SLACK_WEBHOOK_URL, {
      text: `🚨 *Alert from Server*\n${message}`,
    });
    console.log('✅ Slack alert sent === ', innerRes.data);
  } catch (err) {
    console.error('❌ Slack alert failed:', err.message);
  }
};