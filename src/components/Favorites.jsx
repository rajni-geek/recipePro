import { useState, useEffect } from 'react';
import { recipeApi } from '../services/recipeApi';
import { favoritesStorage } from '../utils/localStorage';
import RecipeCard from './RecipeCard';
import './Favorites.css';

const Favorites = ({ onRecipeClick, onToggleFavorite }) => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const favorites = favoritesStorage.getFavorites();

  useEffect(() => {
    const fetchFavoriteRecipes = async () => {
      setLoading(true);
      const recipes = await Promise.all(
        favorites.map(id => recipeApi.getRecipeDetails(id))
      );
      setFavoriteRecipes(recipes.filter(recipe => recipe !== null));
      setLoading(false);
    };

    if (favorites.length > 0) {
      fetchFavoriteRecipes();
    } else {
      setLoading(false);
    }
  }, [favorites.length]);

  if (loading) {
    return (
      <div className="favorites-loading">
        <div className="loading-spinner"></div>
        <p>Loading your favorites...</p>
      </div>
    );
  }

  if (favoriteRecipes.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="empty-state">
          <span className="empty-icon">❤️</span>
          <h3>No favorites yet</h3>
          <p>Start exploring recipes and add them to your favorites!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h2>Your Favorite Recipes ({favoriteRecipes.length})</h2>
      <div className="recipe-grid">
        {favoriteRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            onCardClick={onRecipeClick}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default Favorites;

