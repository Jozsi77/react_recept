import style from "./RecipeStats.module.css";

function RecipeStats({total, favorites}){

    return(
        <div className={style.container}>
            <p className={style.statItem}>Összes recept: {total}</p>
            <p className={style.statItem2}>Kedvencek: {favorites}</p>
        </div>
    )
}

export default RecipeStats
