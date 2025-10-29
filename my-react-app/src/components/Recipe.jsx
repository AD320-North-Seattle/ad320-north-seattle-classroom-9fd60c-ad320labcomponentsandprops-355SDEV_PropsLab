function Recipe (props) {
    return (
        <div class="recipe">
            <h1>{props.recipe.name}</h1>
            <section class="recipeContents">
                <div>
                    <h2>Ingredients</h2>
                    <ul>
                        {props.recipe.ingredients.map((element, index) => (
                            <li key={index}>{element}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2>Instructions</h2>
                    <ol>
                        {props.recipe.instructions.map((element, index) => (
                            <li key={index}> {element}</li>
                        ))}
                    </ol>
                </div>
            </section>

        </div>
    )
}
export default Recipe