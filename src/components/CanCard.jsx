import Stars from './Stars.jsx'
import './CanCard.css'

/** One can in the grid. Tapping the photo opens it large; stars set the rating. */
export default function CanCard({ name, flavor, image, collected, rating, onRate, onOpen }) {
  return (
    <article className={`can-card ${collected ? '' : 'is-missing'}`}>
      <button type="button" className="can-card__photo" onClick={onOpen} aria-label={`View ${name}`}>
        {image ? <img src={image} alt="" loading="lazy" /> : <span>No photo</span>}
      </button>
      <h2 className="can-card__name">{name}</h2>
      {flavor && <p className="can-card__note">{flavor}</p>}
      {!collected && <p className="can-card__note">Not collected</p>}
      <Stars name={name} value={rating} onRate={onRate} />
    </article>
  )
}
