// Import useState
import { useState } from 'react';

// Import data
import data from '../data';

// Import Button and Card components
import Button from '../components/Button';
import Card from '../components/Card';

// Create Home component
function Home() {
  // Store extensions using useState
  const [extensions, setExtensions] = useState(data);

  // Store selected filter using useState
  const [filter, setFilter] = useState('All');
  // Store dark mode status
const [darkMode, setDarkMode] = useState(false);

  // Create function to filter extensions
  function filterExtensions() {
    // Return active extensions
    if (filter === 'Active') {
      return extensions.filter((extension) => extension.isActive);
    }

    // Return inactive extensions
    if (filter === 'Inactive') {
      return extensions.filter((extension) => !extension.isActive);
    }

    // Return all extensions
    return extensions;
  }

  // Create function to toggle extension status
  function handleToggle(id) {
    // Map over extensions and update matching extension
    setExtensions(
      extensions.map((extension) =>
        extension.id === id
          ? { ...extension, isActive: !extension.isActive }
          : extension
      )
    );
  }

  // Create function to remove extension
  function handleRemove(id) {
    // Filter out extension with matching id
    setExtensions(
      extensions.filter((extension) => extension.id !== id)
    );
  }

  return (
  <div className={darkMode ? 'dark-mode' : 'light-mode'}>
      {/* Display website header */}
<header className="header">
  <img
    src={`${import.meta.env.BASE_URL}assets/images/logo.svg`}
    alt="Extensions"
    className="header-logo"
  />

  {/* Display light and dark mode button */}
  <button
    className="theme-button"
    onClick={() => setDarkMode(!darkMode)}
    aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
  >
    <img
      src={darkMode
  ? `${import.meta.env.BASE_URL}assets/images/icon-sun.svg`
  : `${import.meta.env.BASE_URL}assets/images/icon-moon.svg`}
      alt=""
    />
  </button>
</header>

      {/* Group heading and filter buttons */}
      <div className="extensions-header">

        {/* Display heading */}
        <h1>Extensions List</h1>

        {/* Display filter buttons */}
        <div className="filter-buttons">
          <Button
            text="All"
            onClick={() => setFilter('All')}
            className={filter === 'All' ? 'selected' : ''}
          />

          <Button
            text="Active"
            onClick={() => setFilter('Active')}
            className={filter === 'Active' ? 'selected' : ''}
          />

          <Button
            text="Inactive"
            onClick={() => setFilter('Inactive')}
            className={filter === 'Inactive' ? 'selected' : ''}
          />
        </div>
      </div>

      {/* Map over filtered extensions and display cards */}
      <div className="extensions-container">
        {filterExtensions().map((extension) => (
          <Card
            key={extension.id}
            extension={extension}
            handleToggle={handleToggle}
            handleRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}

// Export Home component
export default Home;