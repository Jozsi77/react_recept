import style from "./RecipeCard.module.css";
import RecipeFavoritesButton from "../recipe-favorites/recipe-favorites.button/RecipeFavoriteButton";
import RecipeDetailsButton from "../recipe-details/recipe-details-button/RecipeDetailsButton";


function RecipeCard({ recipe, onDelete, onSelect, onFavorite }) {
    return (
        <div className={style.card}>
            <div className={style.header}>
                <h2>{recipe.title}</h2>
                <span className={style.category}>{recipe.category}</span>
            </div>

            <div className={style.details}>
                <p>Elkészítési idő: {recipe.time} perc</p>
                <p>Értékelés: {recipe.rating} / 5</p>
                <p>Szerző: {recipe.author}</p>
            </div>
            <div className={style.actions}>
                <RecipeFavoritesButton onFavorite={onFavorite}/>
                <RecipeDetailsButton onSelect={onSelect}/>
                <button className={style.deleteBtn} onClick={onDelete}>
                    Törlés
                </button>
            </div>
        </div>
    );
}

export default RecipeCard;
