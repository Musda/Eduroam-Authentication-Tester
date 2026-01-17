const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const router = express.Router();
const db = new sqlite3.Database('./database.db');

// Get statistics
router.get('/stats', (req, res) => {
  const query = `
    SELECT 
      method,
      COUNT(*) as total,
      SUM(success) as success_count,
      COUNT(*) - SUM(success) as failure_count,
      AVG(strftime('%s', timestamp)) as avg_timestamp
    FROM auth_tests 
    GROUP BY method
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const stats = {
      totalTests: 0,
      successRate: 0,
      byMethod: {}
    };

    let totalSuccess = 0;
    let totalTests = 0;

    rows.forEach(row => {
      const method = row.method;
      const successRate = row.total > 0 ? (row.success_count / row.total) * 100 : 0;

      stats.byMethod[method] = {
        total: row.total,
        success: row.success_count,
        failures: row.failure_count,
        successRate: successRate.toFixed(1)
      };

      totalSuccess += row.success_count;
      totalTests += row.total;
    });

    stats.totalTests = totalTests;
    stats.successRate = totalTests > 0 ? (totalSuccess / totalTests) * 100 : 0;

    res.json(stats);
  });
});

// Get recent logs
router.get('/logs', (req, res) => {
  const limit = parseInt(req.query.limit) || 100;
  const offset = parseInt(req.query.offset) || 0;

  const query = `
    SELECT id, login, method, success, timestamp, client_ip, user_agent 
    FROM auth_tests 
    ORDER BY timestamp DESC 
    LIMIT ? OFFSET ?
  `;

  db.all(query, [limit, offset], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      logs: rows,
      count: rows.length
    });
  });
});

// Get detailed test results by ID
router.get('/logs/:id', (req, res) => {
  const id = req.params.id;

  const query = `
    SELECT id, login, method, success, timestamp, client_ip, user_agent 
    FROM auth_tests 
    WHERE id = ?
  `;

  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!row) {
      return res.status(404).json({ error: 'Test not found' });
    }

    res.json(row);
  });
});

module.exports = router;
