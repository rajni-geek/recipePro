import { useState } from 'react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onCardClick, isFavorite, onToggleFavorite }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe.idMeal);
  };

  return (
    <div className="recipe-card" onClick={() => onCardClick(recipe.idMeal)}>
      <div className="recipe-image-container">
        {!imageError ? (
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            onError={handleImageError}
            className="recipe-image"
          />
        ) : (
          <div className="recipe-image-placeholder">
            <span>🍽️</span>
          </div>
        )}
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="recipe-info">
        <h3 className="recipe-title">{recipe.strMeal}</h3>
        {recipe.strCategory && (
          <span className="recipe-category">{recipe.strCategory}</span>
        )}
        {recipe.strArea && (
          <span className="recipe-area">{recipe.strArea}</span>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;

