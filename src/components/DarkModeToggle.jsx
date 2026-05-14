function DarkModeToggle({ darkMode, setDarkMode }) {
    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    return (
        <button
            onClick={toggleDarkMode}
            style={{
                padding: '10px 20px',
                fontSize: '16px',
                cursor: 'pointer',
                borderRadius: '5px',
                border: 'none',
                backgroundColor: darkMode ? '#fff' : '#333',
                color: darkMode ? '#333' : '#fff',
                transition: 'all 0.3s ease'
            }}
        >
            {darkMode ? '🌞 Toggle Light Mode' : '🌙 Toggle Dark Mode'}
        </button>
    );
}

export default DarkModeToggle;