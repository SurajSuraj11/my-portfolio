export default function Portfolio() {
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
          <a href="/portfolio" style={{ color: '#667eea', textDecoration: 'none' }}>Portfolio</a>
          <a href="/blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* PORTFOLIO CONTENT */}
      <div style={{ padding: '3rem 4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          My Portfolio 📁
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '3rem' }}>
          Here are some projects I'm working on
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🌐 Personal Portfolio</h3>
            <p style={{ opacity: 0.8 }}>This very website — built with Next.js and deployed live</p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📱 Coming Soon</h3>
            <p style={{ opacity: 0.8 }}>A mobile app project I'm brainstorming — stay tuned!</p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📊 Data Dashboard</h3>
            <p style={{ opacity: 0.8 }}>A data visualization project — learning new skills every day</p>
          </div>
        </div>
      </div>
    </div>
  );
}