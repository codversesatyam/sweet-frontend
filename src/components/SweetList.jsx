export default function SweetList({ sweets, setSweets }) {
  const purchase = (id) => {
    setSweets(
      sweets.map(s =>
        s.id === id ? { ...s, quantity: s.quantity - 1 } : s
      )
    )
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Available Sweets</h2>

      <div style={styles.grid}>
        {sweets.map(s => (
          <div key={s.id} style={styles.card}>
            <h3 style={styles.name}>{s.name}</h3>

            <p style={styles.meta}>
              Category: <b>{s.category}</b>
            </p>
            <p style={styles.meta}>
              Price: <b>${s.price}</b>
            </p>
            <p
              style={{
                ...styles.stock,
                color: s.quantity === 0 ? "#ef4444" : "#16a34a"
              }}
            >
              Stock: {s.quantity}
            </p>

            <button
              style={{
                ...styles.button,
                background: s.quantity === 0 ? "#9ca3af" : "#6366f1",
                cursor: s.quantity === 0 ? "not-allowed" : "pointer"
              }}
              disabled={s.quantity === 0}
              onClick={() => purchase(s.id)}
            >
              {s.quantity === 0 ? "Out of Stock" : "Purchase"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    marginTop: "20px"
  },
  title: {
    marginBottom: "16px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "16px"
  },
  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
  },
  name: {
    marginBottom: "8px"
  },
  meta: {
    margin: "4px 0",
    color: "#555",
    fontSize: "14px"
  },
  stock: {
    margin: "8px 0",
    fontWeight: "bold"
  },
  button: {
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    color: "#fff",
    fontSize: "14px",
    marginTop: "10px"
  }
}
