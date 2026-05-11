export default function Home() {
  return (
    <main style={{padding: 40}}>
      <h1 style={{
        fontSize: 48,
        color: "#8b5cf6"
      }}>
        VoxVault
      </h1>

      <p>Your private Vox economy.</p>

      <div style={{
        display: "flex",
        gap: 20,
        marginTop: 30,
        flexWrap: "wrap"
      }}>
        <a href="/dashboard">
          <button style={btn}>Dashboard</button>
        </a>

        <a href="/slots">
          <button style={btn}>Slots</button>
        </a>

        <a href="/coinflip">
          <button style={btn}>Coinflip</button>
        </a>
      </div>
    </main>
  )
}

const btn = {
  padding: "14px 24px",
  background: "#8b5cf6",
  border: "none",
  borderRadius: 12,
  color: "white",
  cursor: "pointer"
}
