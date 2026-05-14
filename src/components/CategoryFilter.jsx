function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    return (
        <div style={{ marginBottom: '20px' }}>
            <h3>Filter by Category</h3>
            <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                style={{
                    width: '100%',
                    padding: '10px',
                    fontSize: '14px',
                    borderRadius: '5px',
                    border: '1px solid #ddd',
                    cursor: 'pointer'
                }}
            >
                {categories.map(category => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default CategoryFilter;