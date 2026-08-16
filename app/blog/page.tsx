export default function Blog() {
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
          <a href="/blog" style={{ color: '#667eea', textDecoration: 'none' }}>Blog</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* BLOG CONTENT */}
      <div style={{ padding: '3rem 4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          My Blog 📝
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '3rem' }}>
          Tips, book notes, and lessons from my journey
        </p>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          padding: '2rem',
          borderRadius: '10px',
          border: '1px solid rgba(255,255,255,0.1)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
            📖 My First Blog Post
          </h2>
          <p style={{ opacity: 0.6, marginBottom: '1rem' }}>August 16, 2026</p>
          <p style={{ opacity: 0.9 }}>
            This is where I'll share what I'm learning. 
            Whether it's from books I read, projects I build, or mistakes I make — 
            I want to document it all.
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          padding: '2rem',
          borderRadius: '10px',
          border: '1px solid rgba(255,255,255,0.1)',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
            💡 Lesson Learned: Just Start
          </h2>
          <p style={{ opacity: 0.6, marginBottom: '1rem' }}>August 15, 2026</p>
          <p style={{ opacity: 0.9 }}>
            The hardest part of any project is starting. 
            But once you take that first step, everything gets easier. 
            Build something every day, no matter how small.
          </p>
        </div>
      </div>
    </div>
  );
}