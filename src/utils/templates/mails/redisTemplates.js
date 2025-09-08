const redisMailFailureTemplate = ({ errorMessage, redisHost, timestamp }) => {
    const subject = '[ALERT] Redis Connection Failure';

    const html = `
    <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      
      <title>Redis Connection Failure</title>

      <style>
        body {
          background-color: #f7f7f7;
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }
        .container {
          margin: 20px auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          max-width: 600px;
        }
        .header {
          color: #ffffff;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          background-color: #e74c3c;
        }
        .header h1 {
          margin: 0;
        }
        .content {
          margin-top: 20px;
        }
        .footer {
          text-align: center;
          font-size: 12px;
          color: #777;
          margin-top: 20px;
        }
        .footer a {
          text-decoration: none;
          color: #3498db;
        }
        .alert {
          padding: 10px;
          border-radius: 4px;
          color: #e74c3c;
          margin-bottom: 20px;
          background-color: #ffcccc;
        }
        </style>
      </head>

      <body>

        <div class="container">
        <div class="header">
          <h1>Redis Connection Failure</h1>
        </div>

        <div class="content">
          <div class="alert">
            <strong>ALERT:</strong> Redis connection has failed!
          </div>
          <p>We detected a connection failure with your Redis server.</p>
          <p><strong>Failure Details:</strong></p>
          <ul>
            <li><strong>Error Message:</strong>  ${errorMessage} </li>
            <li><strong>Timestamp:</strong>  ${timestamp} </li>
            <li><strong>Redis Host:</strong> ${redisHost} </li>
          </ul>
          <p>We recommend checking the Redis server status and ensuring it is up and running. If the issue persists, please contact your system administrator.</p>
        </div>

        <div class="footer">
          <p>For more information, visit <a href="https://www.neosofttech.com">Support Center</a>.</p>
          <p>&copy; Copyright © 2022 NeoSOFT Pvt. Ltd. 2025</p>
        </div>
      </div>

</body>
</html>
  `;
  
    const text = `
   ALERT: Redis connection has failed!

    Error Message: ${errorMessage}
    Timestamp:  ${timestamp}
    Redis Host: ${redisHost}

    Please check your Redis server and ensure it is up and running.
  
  `;
  
    return { html, text, subject };
  };
  
export default redisMailFailureTemplate;
  