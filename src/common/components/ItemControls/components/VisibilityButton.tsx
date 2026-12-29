import { FaEye, FaEyeSlash } from 'react-icons/fa6';

type Props = {
  itemName: string;
  isVisible: boolean;
  onToggle: () => void;
};

function VisibilityButton({ itemName, isVisible, onToggle }: Props) {
  const Icon = isVisible ? FaEye : FaEyeSlash;
  const action = isVisible ? 'Hide' : 'Show';

  return (
    <button type="button" title={`${action} in CV`} aria-label={`${action} ${itemName} in CV`} onClick={onToggle}>
      <Icon aria-hidden="true" />
    </button>
  );
}

export default VisibilityButton;
