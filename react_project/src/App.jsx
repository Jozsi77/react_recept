import { useState } from 'react';
import './App.css';
import AddRecipeForm from './components/add-recipe-form/AddRecipeForm';
import RecipeCard from './components/recipe-card/RecipeCard';
import RecipeFilter from './components/recipe-filter/RecipeFilter';
import RecipeDetails from './components/recipe-details/RecipeDetails';
import RecipeStats from './components/recipe-stats/RecipeStats';
import RecipeFavorites from './components/recipe-favorites/RecipeFavorites';

const RECIPES = [
  {
    title: "Húsleves",
    time: 90,
    category: "Leves",
    rating: 5,
    author: "Tóth Gábor",
    description: "Hagyományos, gazdag vasárnapi húsleves sok zöldséggel és csigatésztával.",
    tips: "Lassú tűzön, gyöngyözve főzd, hogy a leves szép tiszta és aranysárga maradjon."
  },
  {
    title: "Rántott csirkemell rizzsel",
    time: 50,
    category: "Főétel",
    rating: 4,
    author: "Varga Júlia",
    description: "Ropogós bundában sült omlós csirkemell párolt jázminrizzsel tálalva.",
    tips: "Sütés előtt pihentesd a bepanírozott húst 10 percig, így nem válik le róla a bunda."
  },
  {
    title: "Somlói galuska",
    time: 70,
    category: "Desszert",
    rating: 5,
    author: "Kiss Márta",
    description: "Háromféle piskótából álló klasszikus desszert dióval, mazsolával, csokiöntettel és tejszínhabbal.",
    tips: "Fogyasztás előtt legalább egy éjszakát hagyd állni a hűtőben, hogy az ízek összeérjenek."
  }
];

const categories = ["Összes", "Leves", "Főétel", "Desszert"];

function App() {
  const [recipes, setRecipes] = useState(RECIPES);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Összes");
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(false);

  function addFavorite(recipeToAdd) {
    if (!favoriteRecipes.includes(recipeToAdd)) {
      setFavoriteRecipes((prev) => [...prev, recipeToAdd]);
    }
  }

  function removeFavorite(recipeToRemove) {
    setFavoriteRecipes((prev) => prev.filter((recipe) => recipe !== recipeToRemove));
  }

  function saveRecipe(title, time, category, rating, author, description, tips) {
    setRecipes((prev) => [
      ...prev,
      {
        title: title,
        time: time,
        category: category,
        rating: rating,
        author: author,
        description: description,
        tips: tips
      }
    ]);
  }

  function handleDelete(recipeToDelete) {
    setRecipes((prev) => prev.filter((recipe) => recipe !== recipeToDelete));
    setFavoriteRecipes((prev) => prev.filter((recipe) => recipe !== recipeToDelete));
    if (selectedRecipe === recipeToDelete) {
      setSelectedRecipe(false);
    }
  }

const filteredRecipes = recipes.filter((recipe) => {
  if (selectedCategory !== "Összes" && recipe.category !== selectedCategory) {
    return false;
  }

  const includes = search.toLowerCase().trim();
  if (!recipe.title.toLowerCase().includes(includes)) {
    return false;
  }

  return true;
});

  return (
    <div className="Container">
      <h1>Receptek</h1>

      <div>
        <RecipeStats total={recipes.length} favorites={favoriteRecipes.length} />
      </div>

      <div className="mainLayout">
        <div className="leftColumn">
          <AddRecipeForm
            categories={categories.filter((c) => c !== "Összes")}
            onSave={saveRecipe}
          />
        </div>

        <div className="centerColumn">
          <RecipeFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategory={setSelectedCategory}
            search={search}
            onSearch={setSearch}
          />

          <div className="cardsList">
            {filteredRecipes.map((m, i) => (
              <RecipeCard
                key={i}
                recipe={m}
                onSelect={() => setSelectedRecipe(m)}
                onDelete={() => handleDelete(m)}
                onFavorite={() => addFavorite(m)}
              />
            ))}
          </div>
        </div>

        <div className="rightColumn">
          <RecipeDetails
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(false)}
          />

          <RecipeFavorites
            favorites={favoriteRecipes}
            onSelect={(recipe) => setSelectedRecipe(recipe)}
            onRemove={(recipe) => removeFavorite(recipe)}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
