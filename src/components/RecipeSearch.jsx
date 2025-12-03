import { useState, useEffect } from 'react';
import './RecipeSearch.css';

const RecipeSearch = ({ onSearch, onFilterChange, categories, areas }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('name'); // 'name' or 'ingredient'
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState('');

  useEffect(() => {
    // Trigger search when filters change
    if (searchQuery || selectedCategory || selectedArea) {
      handleSearch();
    }
  }, [selectedCategory, selectedArea, dietaryPreference]);

  const handleSearch = () => {
    const filters = {
      query: searchQuery,
      searchType,
      category: selectedCategory,
      area: selectedArea,
      dietary: dietaryPreference
    };
    onSearch(filters);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  const handleClear = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedArea('');
    setDietaryPreference('');
    onSearch({ query: '', searchType: 'name', category: '', area: '', dietary: '' });
  };

  return (
    <div className="recipe-search">
      <div className="search-header">
        <h2>🍳 Find Your Perfect Recipe</h2>
        <p>Search by name, ingredient, cuisine, or dietary preference</p>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="search-type-select"
            >
              <option value="name">By Name</option>
              <option value="ingredient">By Ingredient</option>
            </select>
          </div>
          <button type="submit" className="search-btn">Search</button>
        </div>

        <div className="filters">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              onFilterChange({ category: e.target.value });
            }}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.strCategory} value={cat.strCategory}>
                {cat.strCategory}
              </option>
            ))}
          </select>

          <select
            value={selectedArea}
            onChange={(e) => {
              setSelectedArea(e.target.value);
              onFilterChange({ area: e.target.value });
            }}
            className="filter-select"
          >
            <option value="">All Cuisines</option>
            {areas.map((area) => (
              <option key={area.strArea} value={area.strArea}>
                {area.strArea}
              </option>
            ))}
          </select>

          <select
            value={dietaryPreference}
            onChange={(e) => {
              setDietaryPreference(e.target.value);
              onFilterChange({ dietary: e.target.value });
            }}
            className="filter-select"
          >
            <option value="">All Dietary</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="gluten-free">Gluten Free</option>
            <option value="dairy-free">Dairy Free</option>
          </select>

          <button type="button" onClick={handleClear} className="clear-btn">
            Clear Filters
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecipeSearch;

