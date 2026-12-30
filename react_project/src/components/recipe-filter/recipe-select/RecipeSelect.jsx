import style from "./RecipeSelect.module.css";

function RecipeSelect({ value, onChange, options = [] }) {
    return (
        <select className={style.select} value={value} onChange={onChange}>
            {options.map((opt) => (
                <option key={opt} value={opt}>
                    {opt}
                </option>
            ))}
        </select>
    );
}

export default RecipeSelect;
