export default function Toast({ message, variant = 'success', onClose }) {
  if (!message) {
    return null
  }

  return (
    <div className={`toast toast--${variant}`}>
      <span>{message}</span>
      <button type="button" className="toast__close" onClick={onClose}>
        Close
      </button>
    </div>
  )
}
