export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <strong>Womora</strong> — Workout clothes & gym essentials. Student discount 15% for a limited time. 
        <div style={{marginTop:8}}>© {new Date().getFullYear()} Womora Ltd. All rights reserved.</div>
      </div>
    </footer>
  )
}
