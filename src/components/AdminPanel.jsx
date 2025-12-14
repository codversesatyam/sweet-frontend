import { useState } from 'react'

export default function AdminPanel({ sweets, setSweets }) {
  const [name, setName] = useState("")

  const addSweet = () => {
    if (!name) return
    setSweets([
      ...sweets,
      {
        id: Date.now(),
        name,
        category: "Custom",
        price: 10,
        quantity: 5
      }
    ])
    setName("")
  }

  const removeSweet = (id) => {
    setSweets(sweets.filter(s => s.id !== id))
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Panel</h2>

      <div style={styles.card}>
        <h4>Add New Sweet</h4>
        <input
          style={styles.input}
          placeholder="Sweet name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <button style={styles.addBtn} onClick={addSweet}>
          Add Sweet
        </button>
      </div>

      <div style={styles.card}>
        <h4>Manage Sweets</h4>
        {sweets.map(s => (
          <div key={s.id} style={styles.row}>
            <span>{s.name}</span>
            <button
              style={styles.deleteBtn}
              onClick={() => removeSweet(s.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    marginTop: "30px"
  },
  title: {
    marginBottom: "12px"
  },
  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "16px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.08)"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  addBtn: {
    width: "100%",
    padding: "8px",
    background: "#22c55e",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    borderBottom: "1px solid #eee"
  },
  deleteBtn: {
    background: "#ef4444",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
}
