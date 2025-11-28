function UserCard({ user, onUserChange }) {
  return (
    <div className="card user-card">
      <h2>User Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <button onClick={() => onUserChange({ ...user, role: user.role === 'Admin' ? 'User' : 'Admin' })}>
        Toggle Role
      </button>
    </div>
  )
}

export default UserCard
