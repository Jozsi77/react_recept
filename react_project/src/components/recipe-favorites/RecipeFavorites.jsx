import style from "./RecipeFavorites.module.css";
import closeIcon from "../../assets/close.svg"

function RecipeFavorites({favorites, onSelect, onRemove}){

    return(
        <div className={style.box}>
            <h2>Kedvencek:</h2>
            <ul className={style.list}>
                {favorites.map((e,i) => (
                    <li key={i} className={style.item}>
                        <p className={style.title} onClick={() => onSelect(e)}>
                            {e.title}
                        </p>
                        <button className={style.removeBtn} onClick={() => onRemove(e)}> <img src={closeIcon} alt="" /> </button>
                    </li>
                ))}
            </ul>
        </div>
    )   
}

export default RecipeFavorites
