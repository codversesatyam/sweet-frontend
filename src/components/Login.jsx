export default function Login({ onLogin }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sweet Shop Login</h2>
        <p style={styles.subtitle}>Select a role to continue</p>

        <button
          style={styles.userBtn}
          onClick={() => onLogin({ role: "user" })}
        >
          Login as User
        </button>

        <button
          style={styles.adminBtn}
          onClick={() => onLogin({ role: "admin" })}
        >
          Login as Admin
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#fdf2f8"
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "10px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },
  title: {
    marginBottom: "8px"
  },
  subtitle: {
    marginBottom: "20px",
    color: "#555",
    fontSize: "14px"
  },
  userBtn: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#6366f1",
    color: "white",
    fontSize: "14px"
  },
  adminBtn: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#ec4899",
    color: "white",
    fontSize: "14px"
  }
}

