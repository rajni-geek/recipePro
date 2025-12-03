// API service for TheMealDB
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const recipeApi = {
  // Search recipes by name
  searchRecipes: async (query) => {
    try {
      const response = await fetch(`${BASE_URL}/search.php?s=${query}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error searching recipes:', error);
      return [];
    }
  },

  // Search recipes by ingredient
  searchByIngredient: async (ingredient) => {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error searching by ingredient:', error);
      return [];
    }
  },

  // Get recipe details by ID
  getRecipeDetails: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      return null;
    }
  },

  // Get recipes by category
  getRecipesByCategory: async (category) => {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching recipes by category:', error);
      return [];
    }
  },

  // Get recipes by area/cuisine
  getRecipesByArea: async (area) => {
    try {
      const response = await fetch(`${BASE_URL}/filter.php?a=${area}`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching recipes by area:', error);
      return [];
    }
  },

  // Get list of categories
  getCategories: async () => {
    try {
      const response = await fetch(`${BASE_URL}/list.php?c=list`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  // Get list of areas
  getAreas: async () => {
    try {
      const response = await fetch(`${BASE_URL}/list.php?a=list`);
      const data = await response.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching areas:', error);
      return [];
    }
  },

  // Get random recipe
  getRandomRecipe: async () => {
    try {
      const response = await fetch(`${BASE_URL}/random.php`);
      const data = await response.json();
      return data.meals ? data.meals[0] : null;
    } catch (error) {
      console.error('Error fetching random recipe:', error);
      return null;
    }
  }
};

