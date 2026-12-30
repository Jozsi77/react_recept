import RecipeTipps from "../recipe-tipps/RecipteTipps";
import style from "./RecipeDetails.module.css";
import closeIcon from "../../assets/close.svg"

function RecipeDetails({ recipe, onClose }) {
    if (!recipe) {
        return (
            <div className={style.container}>
                <div className={style.box}>
                    <p>Még nincs kiválasztva recept. Kattints a Részletek gombra!</p>
                </div>
            </div>
        );
    }

    return (
        <div className={style.container}>
            <div className={style.header}>
                <h2>{recipe.title}</h2>
                <button onClick={onClose}><img src={closeIcon} alt="" className="image"/></button>
            </div>

            <div className={style.box}>
                <h3>Leírás</h3>
                <p>{recipe.description}</p>
            </div>
            <RecipeTipps recipe={recipe}/>
        </div>
    )
}

export default RecipeDetails;