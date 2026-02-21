import './Badge.css';

const VARIANT_MAP = {
  PS5: 'ps',
  PS4: 'ps',
  'Nintendo Switch': 'switch',
  'Xbox Series X': 'xbox',
};

export default function Badge({ label, variant }) {
  const resolvedVariant = variant || VARIANT_MAP[label] || 'genre';

  return (
    <span className={`badge badge--${resolvedVariant}`}>
      {label}
    </span>
  );
}
