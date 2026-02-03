function applyFallbackRules({ title, description, image_url, category1, category2 }) {
  let score = 100;
  const issues = [];
  const suggestions = [];

  if (!title || title.length < 5) {
    score -= 20;
    issues.push('Titre trop court (< 5 caracteres)');
    suggestions.push('Ajoutez un titre descriptif d\'au moins 5 caracteres');
  }

  if (!description || description.length < 80) {
    score -= 30;
    issues.push('Description trop courte (< 80 caracteres)');
    suggestions.push('Redigez une description detaillee d\'au moins 80 caracteres');
  }

  if (!image_url) {
    score -= 20;
    issues.push('Image manquante');
    suggestions.push('Ajoutez une photo de l\'oeuvre');
  }

  if (category1 && category2 && category1 === category2) {
    score -= 10;
    issues.push('Categories identiques');
    suggestions.push('Choisissez deux categories differentes');
  }

  return { score, issues, suggestions };
}

module.exports = { applyFallbackRules };
