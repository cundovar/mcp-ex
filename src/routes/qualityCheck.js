const express = require('express');
const router = express.Router();
const { analyze } = require('../services/qualityAnalyzer');

router.post('/quality-check', (req, res) => {
  const { title, description, image_url, category1, category2 } = req.body || {};
  const result = analyze({ title, description, image_url, category1, category2 });
  res.json(result);
});

module.exports = router;
