// Import React Switch
import Switch from 'react-switch';

// Create toggle component and receive props
function Toggle({ isActive, onToggle }) {
  return (
    <Switch
      checked={isActive}
      onChange={onToggle}
      checkedIcon={false}
      uncheckedIcon={false}
      onColor="#c72335"
      offColor="#808080"
      height={24}
      width={44}
      aria-label="Toggle extension status"
    />
  );
}

export default Toggle;