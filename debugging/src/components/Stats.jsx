// BUG: This component receives a wrong prop type
// It expects 'stats' object but App will pass it incorrectly
function Stats({ stats }) {
  // Intentional bug: stats might be passed as string instead of object
  // This will cause issues when trying to access stats properties
  return (
    <div className="card stats-card">
      <h2>Statistics</h2>
      <p><strong>Active Users:</strong> {stats.activeUsers || 'N/A'}</p>
      <p><strong>Total Tasks:</strong> {stats.totalTasks || 'N/A'}</p>
      <p><strong>Completion Rate:</strong> {stats.completionRate || '0'}%</p>
    </div>
  )
}

export default Stats
