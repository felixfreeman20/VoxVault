export default function Dashboard() {
  return (
    <main style={{padding: 40}}>
      <h1>Dashboard</h1>

      <div style={card}>
        <h2>Balance</h2>
        <p style={{fontSize: 32}}>12,500 VOX</p>
      </div>

      <div style={{
        display: "flex",
        gap: 20,
        marginTop: 20,
        flexWrap: "wrap"
      }}>
        <div style={card}>
          <h3>Transfer Vox</h3>
          <input placeholder="Username" style={input}/>
          <input placeholder="Amount" style={input}/>
          <button style={btn}>Send</button>
        </div>

        <div style={card}>
          <h3>Recent Transactions</h3>
          <p>+500 VOX</p>
          <p>-1200 VOX</p>
          <p>+3000 VOX</p>
        </div>
      </div>
    </main>
  )
}

const card = {
  background: "#161622",
  padding: 20,
  borderRadius: 16,
  width: 300
}

const input = {
  display: "block",
  marginBottom: 10,
  padding: 10,
  width: "100%"
}

const btn = {
  padding: "10px 20px",
  background: "#8b5cf6",
  border: "none",
  color: "white",
  borderRadius: 10
}
