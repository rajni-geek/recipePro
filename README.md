# 🍳 Recipe Finder App

A modern, responsive React.js application for discovering and managing recipes from around the world. Built with React, this project demonstrates proficiency in frontend development, API integration, state management, and modern UI/UX design.

> 📖 **For detailed technical documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md)**

## ✨ Features

- **Recipe Search**: Search recipes by name or ingredient
- **Advanced Filtering**: Filter by category, cuisine, and dietary preferences
- **Recipe Details**: View detailed recipe information including ingredients, instructions, and video tutorials
- **Favorites System**: Save and manage your favorite recipes with localStorage persistence
- **Responsive Design**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations and transitions
- **API Integration**: Integrated with TheMealDB API for real recipe data

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd newpro
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

The build files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## 🏗️ Project Structure

```
newpro/
├── src/
│   ├── components/
│   │   ├── RecipeSearch.jsx      # Search and filter component
│   │   ├── RecipeList.jsx        # Recipe grid display
│   │   ├── RecipeCard.jsx        # Individual recipe card
│   │   ├── RecipeDetails.jsx     # Recipe detail modal
│   │   ├── Favorites.jsx         # Favorites page
│   │   └── *.css                 # Component styles
│   ├── services/
│   │   └── recipeApi.js          # API service for TheMealDB
│   ├── utils/
│   │   └── localStorage.js       # localStorage utilities
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # App styles
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── package.json
├── README.md                      # Project overview and quick start
└── DOCUMENTATION.md               # Comprehensive technical documentation
```

### Component Hierarchy

```
App (Container)
├── Header & Navigation
├── RecipeSearch (Search Tab)
│   └── Filters & Search Input
├── RecipeList (Search Tab)
│   └── RecipeCard × N
│       └── Favorite Button
├── RecipeDetails (Modal)
│   └── Full Recipe Information
└── Favorites (Favorites Tab)
    └── RecipeCard × N (Favorited Recipes)
```

## 🎯 Key Technologies & Concepts Demonstrated

### Core Technologies
- **React 19**: Latest React with Hooks (useState, useEffect)
- **Vite**: Modern build tool for fast development
- **JavaScript ES6+**: Modern JavaScript features
- **CSS3**: Flexbox, Grid, Animations, Media Queries

### React Concepts
- **React Hooks**: useState, useEffect for state management
- **Component Architecture**: Modular, reusable components
- **Props & State**: Data flow between components
- **Conditional Rendering**: Dynamic UI based on state
- **Event Handling**: Form submissions, click events
- **Lifecycle Management**: useEffect for side effects

### Web Development Concepts
- **API Integration**: RESTful API calls with async/await
- **Local Storage**: Persistent data storage
- **Responsive Design**: Mobile-first, adaptive layouts
- **Error Handling**: Try-catch blocks and error states
- **Loading States**: User feedback during API calls
- **Modal Patterns**: Overlay components for details

## 📱 Features Breakdown

### 🔍 Search Functionality
- **Name Search**: Search recipes by their name
- **Ingredient Search**: Find recipes containing specific ingredients
- **Dual Mode**: Toggle between name and ingredient search
- **Auto-trigger**: Filters automatically trigger search

### 🎛️ Filtering Options
- **Category Filter**: Filter by meal category (Dessert, Seafood, Breakfast, etc.)
- **Cuisine Filter**: Filter by cuisine/area (Italian, Indian, Mexican, etc.)
- **Dietary Filter**: Filter by dietary preferences (Vegetarian, Vegan, Gluten-free, etc.)
- **Combined Filters**: Use multiple filters together for precise results

### 📄 Recipe Details
- **High-quality Images**: Recipe photos with fallback placeholders
- **Complete Ingredients**: Full ingredient list with precise measurements
- **Step-by-step Instructions**: Detailed cooking instructions
- **Video Tutorials**: Direct links to YouTube cooking videos
- **Source Links**: Links to original recipe sources
- **Metadata**: Category, cuisine, and tags information

### ❤️ Favorites System
- **Add/Remove Favorites**: One-click favorite toggling
- **Persistent Storage**: Favorites saved in localStorage
- **Dedicated Page**: Separate view for all favorite recipes
- **Visual Indicators**: Clear favorite status on cards and details
- **Count Display**: Shows number of favorites in navigation

## 🎨 Design Highlights

- Modern gradient backgrounds
- Smooth animations and transitions
- Card-based layout
- Responsive grid system
- Intuitive navigation
- Loading states and empty states
- Modal overlays for recipe details

## 🔧 Customization

You can easily customize:
- Colors: Modify CSS variables in component stylesheets
- API: Change API endpoints in `src/services/recipeApi.js`
- Layout: Adjust grid columns in CSS files
- Features: Add new filters or search options

## 📝 API Information

This app uses [TheMealDB API](https://www.themealdb.com/api.php) - a free, open recipe database. 

### API Details
- **No API Key Required**: Completely free to use
- **Rate Limits**: Generous limits for development and production
- **Data Source**: Community-contributed recipe database
- **Endpoints Used**:
  - `/search.php` - Search by name
  - `/filter.php` - Filter by ingredient, category, or area
  - `/lookup.php` - Get recipe details by ID
  - `/list.php` - Get lists of categories and areas
  - `/random.php` - Get random recipes

For more information, visit [TheMealDB API Documentation](https://www.themealdb.com/api.php)

## 🎓 Learning Outcomes

This project demonstrates proficiency in:

### Frontend Development
- ✅ React component lifecycle and hooks
- ✅ State management without external libraries
- ✅ Component composition and reusability
- ✅ Props drilling and data flow
- ✅ Event handling and user interactions

### API & Data Management
- ✅ RESTful API integration
- ✅ Async/await patterns
- ✅ Error handling in async operations
- ✅ Data transformation and parsing
- ✅ Local storage for persistence

### UI/UX Design
- ✅ Responsive web design principles
- ✅ Modern CSS techniques (Flexbox, Grid)
- ✅ Loading and empty states
- ✅ Modal and overlay patterns
- ✅ Smooth animations and transitions

### Best Practices
- ✅ Code organization and structure
- ✅ Separation of concerns
- ✅ Error handling strategies
- ✅ Performance considerations
- ✅ Accessibility basics

## 📄 License

This project is open source and available for educational purposes.

## 📚 Documentation

- **[README.md](./README.md)**: Project overview and quick start guide
- **[DOCUMENTATION.md](./DOCUMENTATION.md)**: Comprehensive technical documentation including:
  - Architecture overview
  - Component documentation with props and functionality
  - API service layer details
  - State management flow
  - Data flow diagrams
  - Code examples
  - Technical decisions and rationale
  - Performance considerations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect GitHub repo, auto-deploys
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- **Any Static Host**: Upload `dist` folder contents

### Environment Variables
No environment variables required - TheMealDB API is public and free.

## 🤝 Contributing

This is a portfolio project, but suggestions and improvements are welcome!

## 👨‍💻 Author

Built as a portfolio project to showcase React.js skills for fresher interviews.

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Cooking! 🍳👨‍🍳**

For detailed technical information, architecture decisions, and code examples, please refer to [DOCUMENTATION.md](./DOCUMENTATION.md).
