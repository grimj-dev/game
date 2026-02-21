import './StarRating.css';

export default function StarRating({ value, max = 5 }) {
  const stars = [];

  for (let i = 1; i <= max; i++) {
    if (i <= Math.floor(value)) {
      stars.push(<span key={i} className="star star--full">★</span>);
    } else if (i - 0.5 <= value) {
      stars.push(<span key={i} className="star star--half">★</span>);
    } else {
      stars.push(<span key={i} className="star star--empty">★</span>);
    }
  }

  return <span className="star-rating">{stars}</span>;
}
