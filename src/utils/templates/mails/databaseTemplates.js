const databaseMailFailureTemplate = ({ errorMessage, timestamp, dbHost, dbDialect, dbName }) => {
    const subject = '[ALERT] DB Connection Failure';

    const html = `
    <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Database Connection Failure</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f7f7f7;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      }
      .header {
        background-color: #e74c3c;
        color: #ffffff;
        padding: 15px;
        border-radius: 8px;
        text-align: center;
      }
      .header h1 {
        margin: 0;
      }
      .content {
        margin-top: 20px;
      }
      .footer {
        margin-top: 20px;
        text-align: center;
        font-size: 12px;
        color: #777;
      }
      .footer a {
        color: #3498db;
        text-decoration: none;
      }
      .alert {
        background-color: #ffcccc;
        padding: 10px;
        border-radius: 4px;
        color: #c0392b;
        margin-bottom: 20px;
      }
    </style>
  </head>
  <body>
  
    <div class="container">
      <div class="header">
        <h1>Database Connection Failure</h1>
      </div>
  
      <div class="content">
        <div class="alert">
          <strong>ALERT:</strong> Database connection has failed!
        </div>
        <p>We detected a connection failure with your database.</p>
        <p><strong>Failure Details:</strong></p>
        <ul>
          <li><strong>Error Message:</strong> ${errorMessage}</li>
          <li><strong>Timestamp:</strong> ${timestamp}</li>
          <li><strong>Database Host:</strong> ${dbHost}</li>
          <li><strong>Dialect:</strong> ${dbDialect}</li>
          <li><strong>Database Name:</strong> ${dbName}</li>
        </ul>
        <p>Please verify your database status, credentials, and network configuration.</p>
      </div>
  
      <div class="footer">
        <p>For more help, visit <a href="https://www.neosofttech.com">Support Center</a>.</p>
        <p>&copy; NeoSOFT Pvt. Ltd. 2025</p>
      </div>
    </div>
  
  </body>
  </html>
  `;
  
    const text = `
  ALERT: Database connection has failed!
  
  Error Message: ${errorMessage}
  Timestamp: ${timestamp}
  Database Host: ${dbHost}
  Dialect: ${dbDialect}
  Database Name: ${dbName}
  
  Please check your database status and credentials.
  `;
  
    return { html, text, subject };
  };
  
export default databaseMailFailureTemplate;
  