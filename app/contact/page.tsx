export default function Contact() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '2rem'
    }}>
      {/* NAVIGATION */}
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
          <a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a>
          <a href="/services" style={{ color: 'white', textDecoration: 'none' }}>Services</a>
          <a href="/portfolio" style={{ color: 'white', textDecoration: 'none' }}>Portfolio</a>
          <a href="/blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</a>
          <a href="/contact" style={{ color: '#667eea', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* CONTACT CONTENT */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '70vh',
        flexDirection: 'column',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Get In Touch ✉️
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2rem' }}>
          I'd love to hear from you!
        </p>

        <div style={{
          display: 'flex',
          gap: '2rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '1.5rem 2.5rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            minWidth: '200px'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📧</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Email</p>
            <a href="mailto:surajkattel122@gmail.com" style={{ color: '#667eea', textDecoration: 'none' }}>
              surajkattel122@gmail.com
            </a>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '1.5rem 2.5rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            minWidth: '200px'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌐</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Social</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', fontSize: '1.5rem' }}>
              <a href="https://instagram.com/suraj.kattel.31" style={{ color: 'white', textDecoration: 'none' }}>📸</a>
              <a href="https://youtube.com/@itz_Shihao" style={{ color: 'white', textDecoration: 'none' }}>▶️</a>
              <a href="https://facebook.com/suraj.kattel.31" style={{ color: 'white', textDecoration: 'none' }}>📘</a>
            </div>
          </div>
        </div>

        <p style={{ marginTop: '3rem', opacity: 0.6, fontSize: '0.9rem' }}>
          I'll get back to you as soon as possible! 🙌
        </p>
      </div>
    </div>
  );
}