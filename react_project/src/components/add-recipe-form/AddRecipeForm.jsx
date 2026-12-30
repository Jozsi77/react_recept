import { useState } from "react";
import style from "./AddRecipeForm.module.css";
import RecipeSelect from "../recipe-filter/recipe-select/RecipeSelect";

function AddRecipeForm({ categories, onSave }) {
    const [title, setTitle] = useState("");
    const [time, setTime] = useState(0);
    const [category, setCategory] = useState(categories[0]);
    const [rating, setRating] = useState(0);
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [tips, setTips] = useState("");

    return (
        <div className={style.formContainer}>
            <h2>Új recept</h2>

            <div className={style.input}>
                <label>Név</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className={style.input}>
                <label>Elkészítési idő</label>
                <input type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} />
            </div>

            <div className={style.input}>
                <label>Kategória</label>
                <RecipeSelect value={category} onChange={(e) => setCategory(e.target.value)} options={categories} />
            </div>

            <div className={style.input}>
                <label>Értékelés</label>
                <input type="number" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} />
            </div>

            <div className={style.input}>
                <label>Szerző</label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
            </div>

            <div className={style.input}>
                <label>Leírás</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div className={style.input}>
                <label>Tippek</label>
                <input type="text" value={tips} onChange={(e) => setTips(e.target.value)} />
            </div>

            <button
                className={style.saveBtn}
                onClick={() => onSave(title, time, category, rating, author, description, tips)}
            >
                Hozzáad
            </button>
        </div>
    );
}

export default AddRecipeForm;
