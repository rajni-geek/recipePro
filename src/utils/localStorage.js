// Utility functions for localStorage operations

export const favoritesStorage = {
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem('recipeFavorites');
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  addFavorite: (recipeId) => {
    try {
      const favorites = favoritesStorage.getFavorites();
      if (!favorites.includes(recipeId)) {
        favorites.push(recipeId);
        localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
      }
    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  },

  removeFavorite: (recipeId) => {
    try {
      const favorites = favoritesStorage.getFavorites();
      const updatedFavorites = favorites.filter(id => id !== recipeId);
      localStorage.setItem('recipeFavorites', JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  },

  isFavorite: (recipeId) => {
    const favorites = favoritesStorage.getFavorites();
    return favorites.includes(recipeId);
  }
};

