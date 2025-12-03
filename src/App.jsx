import { useState, useEffect } from 'react';
import { recipeApi } from './services/recipeApi';
import { favoritesStorage } from './utils/localStorage';
import RecipeSearch from './components/RecipeSearch';
import RecipeList from './components/RecipeList';
import RecipeDetails from './components/RecipeDetails';
import Favorites from './components/Favorites';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('search'); // 'search' or 'favorites'
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage
    setFavorites(favoritesStorage.getFavorites());

    // Load categories and areas for filters
    const loadFilters = async () => {
      const [cats, areasData] = await Promise.all([
        recipeApi.getCategories(),
        recipeApi.getAreas()
      ]);
      setCategories(cats);
      setAreas(areasData);
    };

    loadFilters();
  }, []);

  const handleSearch = async (filters) => {
    setLoading(true);
    let results = [];

    try {
      if (filters.category) {
        results = await recipeApi.getRecipesByCategory(filters.category);
      } else if (filters.area) {
        results = await recipeApi.getRecipesByArea(filters.area);
      } else if (filters.query) {
        if (filters.searchType === 'ingredient') {
          results = await recipeApi.searchByIngredient(filters.query);
        } else {
          results = await recipeApi.searchRecipes(filters.query);
        }
      } else {
        // If no filters, show some random recipes or popular ones
        const randomRecipes = [];
        for (let i = 0; i < 10; i++) {
          const random = await recipeApi.getRandomRecipe();
          if (random) randomRecipes.push(random);
        }
        results = randomRecipes;
      }

      // Apply dietary filter if selected
      if (filters.dietary && results.length > 0) {
        // Note: TheMealDB doesn't have dietary info, so we'll filter by name/ingredients
        // This is a basic implementation
        results = results.filter(recipe => {
          const mealName = recipe.strMeal?.toLowerCase() || '';
          const category = recipe.strCategory?.toLowerCase() || '';
          
          if (filters.dietary === 'vegetarian') {
            return !mealName.includes('chicken') && 
                   !mealName.includes('beef') && 
                   !mealName.includes('pork') && 
                   !mealName.includes('fish') &&
                   !mealName.includes('meat');
          }
          // For other dietary preferences, we'd need more sophisticated filtering
          return true;
        });
      }

      setRecipes(results);
    } catch (error) {
      console.error('Error searching recipes:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filters) => {
    // This can be used for real-time filtering if needed
  };

  const handleRecipeClick = (recipeId) => {
    setSelectedRecipeId(recipeId);
  };

  const handleCloseDetails = () => {
    setSelectedRecipeId(null);
  };

  const handleToggleFavorite = (recipeId) => {
    const isFavorite = favorites.includes(recipeId);
    if (isFavorite) {
      favoritesStorage.removeFavorite(recipeId);
    } else {
      favoritesStorage.addFavorite(recipeId);
    }
    setFavorites(favoritesStorage.getFavorites());
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🍳 Recipe Finder</h1>
          <p>Discover delicious recipes from around the world</p>
        </div>
        <nav className="app-nav">
          <button
            className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            🔍 Search
          </button>
          <button
            className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ Favorites ({favorites.length})
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'search' ? (
          <>
            <RecipeSearch
              onSearch={handleSearch}
              onFilterChange={handleFilterChange}
              categories={categories}
              areas={areas}
            />
            <RecipeList
              recipes={recipes}
              onRecipeClick={handleRecipeClick}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              loading={loading}
            />
          </>
        ) : (
          <Favorites
            onRecipeClick={handleRecipeClick}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </main>

      {selectedRecipeId && (
        <RecipeDetails
          recipeId={selectedRecipeId}
          onClose={handleCloseDetails}
          isFavorite={favorites.includes(selectedRecipeId)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      <footer className="app-footer">
        <p>Powered by TheMealDB API | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
