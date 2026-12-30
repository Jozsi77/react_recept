import RecipeSelect from "./recipe-select/RecipeSelect";
import style from "./RecipeFilter.module.css";

function RecipeFilter({ categories, selectedCategory, onCategory, search, onSearch }) {
    return (
        <div className={style.container}>
            <div className={style.filterGroup}>
                <label>Kategória: </label>
                <RecipeSelect
                    value={selectedCategory}
                    onChange={(e) => onCategory(e.target.value)}
                    options={categories}
                />
            </div>

            <div className={style.filterGroup}>
                <label>Keresés: </label>
                <input
                    className={style.searchInput}
                    type="text"
                    placeholder="Recept neve"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>
        </div>
    );
}

export default RecipeFilter;
