export default function Stars({ name, value = 0, onRate }) {
  return (
    <div className="stars" role="group" aria-label={`Rating for ${name}`}>
      {[1, 2, 3].map((n) => (
        <button
          key={n}
          type="button"
          className={`stars__star ${n <= value ? 'is-on' : ''}`}
          aria-label={`${n} of 3 stars`}
          aria-pressed={value === n}
          onClick={() => onRate(n)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z" />
          </svg>
        </button>
      ))}
    </div>
  )
}
