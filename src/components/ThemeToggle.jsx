import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {isDarkMode ? '☀️ Светлая' : '🌙 Тёмная'}
    </button>
  );
};

export default ThemeToggle;