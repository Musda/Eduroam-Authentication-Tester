const { exec } = require('child_process');
const path = require('path');

/**
 * Executes eapol_test with given configuration and returns result
 * @param {string} configPath - Path to the wpa_supplicant config file
 * @returns {Promise<{output: string, success: boolean, error: string}>}
 */
async function runEapolTest(configPath) {
  return new Promise((resolve, reject) => {
    const eapolPath = '/usr/local/bin/eapol_test';
    const { RADIUS_SERVER, CLIENT_SECRET } = process.env;

    if (!eapolPath || !RADIUS_SERVER || !CLIENT_SECRET) {
      return reject(new Error('EAPOL test configuration not set in environment'));
    }

    const command = `${eapolPath} -c ${configPath} -s ${CLIENT_SECRET} -a ${RADIUS_SERVER}`;

    exec(command, { timeout: 10000 }, (error, stdout, stderr) => {
      const output = stdout + stderr;
      // Check for success in output. We check for both the standard eapol_test success message
      // and a generic "SUCCESS" string as requested.
      // We determine success based on output content, ignoring exit code if success message is present.
      const success = output.includes('EAPOL: EAP-Response/Success') || output.includes('SUCCESS');

      if (error && !success) {
        console.error('EAPOL test failed:', error.message);
        resolve({ output, success: false, error: error.message });
      } else {
        resolve({ output, success, error: null });
      }
    });
  });
}

module.exports = { runEapolTest };
