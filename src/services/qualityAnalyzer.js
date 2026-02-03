const { applyFallbackRules } = require('../rules/fallbackRules');

function analyze(artwork) {
  const { score, issues, suggestions } = applyFallbackRules(artwork);

  return {
    score: Math.max(0, score),
    issues,
    suggestions,
  };
}

module.exports = { analyze };
