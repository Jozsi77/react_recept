import style from "./RecipeDetailsButton.module.css";

function RecipeDetailsButton({onSelect}) {

    return (
        <button className={style.detailsBtn} onClick={onSelect}>
            Részletek
        </button>
    )
}

export default RecipeDetailsButton