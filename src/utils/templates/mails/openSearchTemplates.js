const openSearchMailFailureTemplate = ({ errorMessage, opensearchHost, timestamp }) => {
    const subject = '[ALERT] OpenSearch Connection Failure';

    const html = `
    <html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OpenSearch Connection Failure</title>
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
      background-color: #f39c12;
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
      background-color: #ffeb99;
      padding: 10px;
      border-radius: 4px;
      color: #f39c12;
      margin-bottom: 20px;
    }
  </style>
</head>
<body>

  <div class="container">
    <div class="header">
      <h1>OpenSearch Connection Failure</h1>
    </div>

    <div class="content">
      <div class="alert">
        <strong>ALERT:</strong> OpenSearch connection has failed!
      </div>
      <p>We detected a connection failure with your OpenSearch server.</p>
      <p><strong>Failure Details:</strong></p>
      <ul>
        <li><strong>Error Message:</strong> ${errorMessage}</li>
        <li><strong>Timestamp:</strong> ${timestamp}</li>
        <li><strong>OpenSearch Host:</strong> ${opensearchHost}</li>
      </ul>
      <p>We recommend checking the OpenSearch server status and ensuring it is up and running. If the issue persists, please contact your system administrator.</p>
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
     ALERT: OpenSearch connection has failed!
  
      Error Message: ${errorMessage}
      Timestamp: ${timestamp}
      OpenSearch Host: ${opensearchHost}
  
      Please check your OpenSearch server and ensure it is up and running.
  
  `;
  
    return { html, text, subject };
  };
  
export default openSearchMailFailureTemplate;
  