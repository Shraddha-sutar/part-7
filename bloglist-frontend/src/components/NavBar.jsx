import { Link, useNavigate } from 'react-router-dom'
import { useUserValue, useUserDispatch } from '../contexts/UserContext'

const NavBar = () => {
  const user = useUserValue()
  const dispatch = useUserDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' })
    window.localStorage.removeItem('loggedBlogAppUser')
    navigate('/')   // logout → back to login page
  }

  return (
    <nav style={{
      padding: "10px",
      background: "#f0f0f0",
      marginBottom: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      
      {/* LEFT SIDE LINKS */}
      <div>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/users" style={{ marginRight: "15px" }}>Users</Link>
        <Link to="/blogs">Blogs</Link>
      </div>

      {/* RIGHT SIDE — LOGGED USER + LOGOUT */}
      <div>
        {user ? (
          <>
            <span style={{ marginRight: "15px" }}>
              Logged in as <b>{user.name}</b>
            </span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>

    </nav>
  )
}

export default NavBar
