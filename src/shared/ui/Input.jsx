export default function Input({ label, id, error, className = '', ...props }) {
  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <input id={id} className="field__control" {...props} />
      {error && <p className="field__error">{error}</p>}
    </div>
  )
}
