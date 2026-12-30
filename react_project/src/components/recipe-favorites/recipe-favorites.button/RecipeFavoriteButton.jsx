import style from "./RecipeFavoriteButton.module.css";
import heart from "../../../assets/heart.svg";

function RecipeFavoritesButton({ onFavorite }) {

    return (
        <button className={style.favoriteBtn} onClick={onFavorite}>
            <img src={heart} alt="" />
        </button>
    )
}

export default RecipeFavoritesButton