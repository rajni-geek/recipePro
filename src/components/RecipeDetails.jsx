import { useState, useEffect } from 'react';
import { recipeApi } from '../services/recipeApi';
import './RecipeDetails.css';

const RecipeDetails = ({ recipeId, onClose, isFavorite, onToggleFavorite }) => {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      setLoading(true);
      const data = await recipeApi.getRecipeDetails(recipeId);
      setRecipe(data);
      setLoading(false);
    };

    if (recipeId) {
      fetchRecipeDetails();
    }
  }, [recipeId]);

  const parseIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure: measure || '' });
      }
    }
    return ingredients;
  };

  const handleFavoriteClick = () => {
    onToggleFavorite(recipeId);
  };

  if (loading) {
    return (
      <div className="recipe-details-overlay" onClick={onClose}>
        <div className="recipe-details-modal" onClick={(e) => e.stopPropagation()}>
          <div className="loading-spinner"></div>
          <p>Loading recipe details...</p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="recipe-details-overlay" onClick={onClose}>
        <div className="recipe-details-modal" onClick={(e) => e.stopPropagation()}>
          <p>Recipe not found</p>
          <button onClick={onClose} className="close-btn">Close</button>
        </div>
      </div>
    );
  }

  const ingredients = parseIngredients(recipe);

  return (
    <div className="recipe-details-overlay" onClick={onClose}>
      <div className="recipe-details-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="recipe-details-content">
          <div className="recipe-details-header">
            <div className="recipe-details-image-container">
              {!imageError ? (
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  onError={() => setImageError(true)}
                  className="recipe-details-image"
                />
              ) : (
                <div className="recipe-image-placeholder large">
                  <span>🍽️</span>
                </div>
              )}
            </div>
            <div className="recipe-details-info">
              <h1>{recipe.strMeal}</h1>
              <div className="recipe-meta">
                {recipe.strCategory && (
                  <span className="meta-badge">📁 {recipe.strCategory}</span>
                )}
                {recipe.strArea && (
                  <span className="meta-badge">🌍 {recipe.strArea}</span>
                )}
                {recipe.strTags && (
                  <span className="meta-badge">🏷️ {recipe.strTags}</span>
                )}
              </div>
              <button
                className={`favorite-btn-large ${isFavorite ? 'active' : ''}`}
                onClick={handleFavoriteClick}
              >
                {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
            </div>
          </div>

          {recipe.strYoutube && (
            <div className="recipe-video">
              <h3>Watch Video Tutorial</h3>
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-link"
              >
                ▶️ Watch on YouTube
              </a>
            </div>
          )}

          <div className="recipe-ingredients">
            <h3>Ingredients</h3>
            <ul className="ingredients-list">
              {ingredients.map((item, index) => (
                <li key={index}>
                  <span className="ingredient-name">{item.ingredient}</span>
                  {item.measure && (
                    <span className="ingredient-measure">{item.measure}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="recipe-instructions">
            <h3>Instructions</h3>
            <div className="instructions-text">
              {recipe.strInstructions.split('\n').map((paragraph, index) => (
                paragraph.trim() && (
                  <p key={index}>{paragraph.trim()}</p>
                )
              ))}
            </div>
          </div>

          {recipe.strSource && (
            <div className="recipe-source">
              <a
                href={recipe.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                📖 View Original Source
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;

