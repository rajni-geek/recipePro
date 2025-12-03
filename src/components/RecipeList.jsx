import RecipeCard from './RecipeCard';
import './RecipeList.css';

const RecipeList = ({ recipes, onRecipeClick, favorites, onToggleFavorite, loading }) => {
  if (loading) {
    return (
      <div className="recipe-list-loading">
        <div className="loading-spinner"></div>
        <p>Searching for delicious recipes...</p>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="recipe-list-empty">
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <h3>No recipes found</h3>
          <p>Try adjusting your search or filters to find more recipes!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            onCardClick={onRecipeClick}
            isFavorite={favorites.includes(recipe.idMeal)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;

