export default function StatusMessage({ loading, loadingText, error, onRetry }) {
  if (loading) {
    return <div className="status-banner loading">⏳ {loadingText}</div>
  }

  if (error) {
    return (
      <div className="status-banner error">
        <span>⚠ {error}</span>
        {onRetry && <button onClick={onRetry}>COBA LAGI</button>}
      </div>
    )
  }

  return null
}
