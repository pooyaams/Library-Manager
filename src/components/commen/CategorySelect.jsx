import React from 'react';

function CategorySelect({value, onChange, register}) {
    return (
        <div>
            <select value={value} onChange={(e) => onChange(e.target.value)} {...register} className={"w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"}>
                <option value={""}>All Categories</option>
                <option value="Mystery">Mystery</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Romance">Romance</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Thriller">Thriller</option>
                <option value="Historical Fiction">Historical Fiction</option>
                <option value="Adventure">Adventure</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Drama">Drama</option>
                <option value="Cooking">Cooking</option>
                <option value="Nature">Nature</option>
                <option value="Self-Help">Self-Help</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Travel">Travel</option>
                <option value="Fiction">Fiction</option>
                <option value="Biography">Biography</option>
                <option value="Technology">Technology</option>
                <option value="History">History</option>
                <option value="Science">Science</option>
                <option value="Graphic Novel">Graphic Novel</option>
                <option value="Classic">Classic</option>
                <option value="Psychology">Psychology</option>
                <option value="Anthropology">Anthropology</option>
            </select>
        </div>
    );
}

export default CategorySelect;