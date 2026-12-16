// Import components
import Button from './Button';
import Toggle from './Toggle';

// Create card component and receive props
function Card({ extension, handleToggle, handleRemove }) {
  return (
    <div className="extension-card">

      {/* Group logo and extension information */}
      <div className="card-content">

        {/* Display extension logo */}
        <img
  src={`${import.meta.env.BASE_URL}${extension.logo.replace('./', '')}`}
  alt={extension.name}
/>

        {/* Group name and description */}
        <div className="card-text">

          {/* Display extension name */}
          <h2>{extension.name}</h2>

          {/* Display extension description */}
          <p>{extension.description}</p>

        </div>
      </div>

      {/* Display remove button and toggle */}
      <div className="card-actions">
        <Button
          text="Remove"
          onClick={() => handleRemove(extension.id)}
          className="remove-button"
        />

        <Toggle
          isActive={extension.isActive}
          onToggle={() => handleToggle(extension.id)}
        />
      </div>
    </div>
  );
}

export default Card;