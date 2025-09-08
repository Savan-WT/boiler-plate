import opensearchClient from './conn.js';
import sendMailOpenSearchFailureAlert from "./../services/mailings/openSearchMails.js"

let alertSent = false;
  
const wrapOpenSearch = (client) => {
  const handler = {
    get(target, prop) {
      const value = target[prop];

      if (typeof value === 'function') {
        return async (...args) => {
          try {
            const result = await value.apply(target, args);
            alertSent = false; // Reset if successful
            return result;
          } catch (err) {
            console.error(`❌ OpenSearch method "${prop}" failed:`, err.message);

            if (!alertSent) {
              alertSent = true;

              await sendMailOpenSearchFailureAlert(
                '🚨 OpenSearch Runtime Error',
                `Method "${prop}" failed:\n\n${err.message}`
              );
            }

            throw err;
          }
        };
      }

      return value;
    },
  };

  return new Proxy(client, handler);
};

const safeOpenSearchClient = wrapOpenSearch(opensearchClient);

export default safeOpenSearchClient;
