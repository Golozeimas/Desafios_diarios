import '../../styles/index.css';

export function Spinner({ size = 40, color = '#3b82f6' }) {
  return (
    <div
      className="spinner"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderTopColor: color,
      }}
      role="status"
      aria-label="Carregando"
    />
  );
}