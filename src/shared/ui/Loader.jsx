export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="loader">
      <span className="loader__spinner" />
      <span>{label}</span>
    </div>
  )
}
