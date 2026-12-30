import style from "./RecipeTipps.module.css";

function RecipeTipps({recipe}) {

    return (
        <div className={style.box}>
            <h3>Tippek</h3>
            <p>{recipe.tips ? recipe.tips : "Nincs megadva tipp ehhez a recepthez."}</p>
        </div>
    )
}

export default RecipeTipps