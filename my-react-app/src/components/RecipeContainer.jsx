import { recipes } from "../data/data"
import Recipe from "./Recipe.jsx"

const RecipeContainer = () => {
    return (
        <div class="recipeContainer">
            {recipes.map(recipe => <Recipe key={recipe.name} recipe={recipe} />)}
        </div>
    )
}
export default RecipeContainer;