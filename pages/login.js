export default function Login(){
  return (
    <div style={{minHeight:'100vh',display:'grid',placeItems:'center'}}>
      <div style={{maxWidth:520,width:'92%',padding:24,border:'1px solid #eee',borderRadius:16}}>
        <div style={{display:'grid',placeItems:'center',gap:10,marginBottom:20}}>
          <div style={{width:38,height:38,border:'2px solid #000',transform:'skewX(-15deg)'}}/>
          <h2 style={{margin:0}}>WOMORA LOGIN</h2>
          <p style={{margin:0,textAlign:'center',color:'#666'}}>Shop your styles, save picks to your wishlist, track those orders & train with us.</p>
        </div>
        <label>Email address*</label>
        <input style={{width:'100%',padding:12,border:'1px solid #ddd',borderRadius:10,margin:'6px 0 12px'}} placeholder="you@example.com"/>
        <label>Password*</label>
        <input type="password" style={{width:'100%',padding:12,border:'1px solid #ddd',borderRadius:10,margin:'6px 0 8px'}} placeholder="••••••••"/>
        <div style={{textAlign:'right',marginBottom:14}}><a href="#">Forgot password?</a></div>
        <button style={{width:'100%',padding:14,border:'none',borderRadius:999,background:'#000',color:'#fff',fontWeight:700}}>LOG IN</button>
        <div style={{textAlign:'center',marginTop:12}}>Don't have an account? <a href="#">Sign up</a></div>
      </div>
    </div>
  )
}
