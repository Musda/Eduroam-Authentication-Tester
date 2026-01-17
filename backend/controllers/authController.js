const sqlite3 = require('sqlite3').verbose();
const { runEapolTest } = require('../utils/eapolTest');
const path = require('path');

// Initialize database
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Database connection error:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

/**
 * Handles EAPOL authentication test request
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function testAuthentication(req, res) {
  const { login, password } = req.body;

  // Validate input
  if (!login || !password) {
    return res.status(400).json({ error: 'Login and password are required' });
  }

  // Sanitize inputs (prevent command injection)
  const sanitizedLogin = login.replace(/[^a-zA-Z0-9@._-]/g, '');
  const sanitizedPassword = password.replace(/[^a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, '');

  const methods = [
    {
      name: 'PEAP_MSCHAPV2',
      template: `network={
        ssid="eduroam"
        key_mgmt=WPA-EAP
        eap=PEAP
        identity="${sanitizedLogin}"
        anonymous_identity="${sanitizedLogin}"
        password="${sanitizedPassword}"
        phase2="autheap=MSCHAPV2"
      }`
    },
    {
      name: 'TTLS_PAP',
      template: `network={
        ssid="eduroam"
        key_mgmt=WPA-EAP
        eap=TTLS
        identity="${sanitizedLogin}"
        anonymous_identity="${sanitizedLogin}"
        password="${sanitizedPassword}"
        phase2="auth=PAP"
      }`
    }
  ];

  const results = [];

  try {
    // Create temporary directory if it doesn't exist
    const tmpDir = path.join(__dirname, '../tmp/eduroam_test');
    const fs = require('fs');
    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }

    for (const method of methods) {
      const configPath = path.join(tmpDir, `config_${Date.now()}_${method.name}.conf`);
      fs.writeFileSync(configPath, method.template);

      const { output, success, error } = await runEapolTest(configPath);

      // Save to database
      const clientIp = req.ip || req.connection.remoteAddress;
      const userAgent = req.get('User-Agent') || 'Unknown';

      db.run(
        'INSERT INTO auth_tests (login, password, method, success, client_ip, user_agent) VALUES (?, ?, ?, ?, ?, ?)',
        [sanitizedLogin, sanitizedPassword, method.name, success ? 1 : 0, clientIp, userAgent],
        (err) => {
          if (err) {
            console.error('Database insert error:', err.message);
          }
        }
      );

      // Clean up config file
      fs.unlinkSync(configPath);

      results.push({
        method: method.name,
        success,
        output,
        error
      });
    }

    res.json({ results });
  } catch (error) {
    console.error('Authentication test error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { testAuthentication };
