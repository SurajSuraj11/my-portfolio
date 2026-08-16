export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* NAVIGATION BAR */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 4rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Suraj<span style={{ color: '#667eea' }}>.</span>
        </h2>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="/" style={{ color: '#667eea', textDecoration: 'none' }}>Home</a>
          <a href="/services" style={{ color: 'white', textDecoration: 'none' }}>Services</a>
          <a href="/portfolio" style={{ color: 'white', textDecoration: 'none' }}>Portfolio</a>
          <a href="/blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        flexDirection: 'column',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <img 
          src="/profile.jpg" 
          alt="Suraj" 
          style={{ 
            width: '150px', 
            height: '150px', 
            borderRadius: '50%',
            marginBottom: '1.5rem',
            border: '4px solid #667eea'
          }} 
        />
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
          Hey, I'm Suraj 👋
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '0.5rem', opacity: 0.9 }}>
          Building cool websites, one line at a time
        </p>
        <p style={{ fontSize: '1.2rem', opacity: 0.7, marginBottom: '2rem' }}>
          Welcome to my portfolio — coming soon!
        </p>
        <div style={{ display: 'flex', gap: '2rem', fontSize: '2rem' }}>
          <a href="https://instagram.com/suraj.kattel.31" style={{ color: 'white', textDecoration: 'none' }}>📸</a>
          <a href="https://youtube.com/@itz_Shihao" style={{ color: 'white', textDecoration: 'none' }}>▶️</a>
          <a href="https://facebook.com/suraj.kattel.31" style={{ color: 'white', textDecoration: 'none' }}>📘</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>✉️</a>
        </div>
      </div>
    </div>
  );
}