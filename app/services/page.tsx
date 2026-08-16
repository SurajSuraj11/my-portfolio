export default function Services() {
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
          <a href="/services" style={{ color: '#667eea', textDecoration: 'none' }}>Services</a>
          <a href="/portfolio" style={{ color: 'white', textDecoration: 'none' }}>Portfolio</a>
          <a href="/blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* SERVICES CONTENT */}
      <div style={{ padding: '3rem 4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          My Services 💼
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '3rem' }}>
          Here's what I can do for you
        </p>

        {/* Service Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📄</h3>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>PDF Editing & Formatting</h3>
            <p style={{ opacity: 0.8 }}>Clean, professional formatting for your documents</p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📊</h3>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Data Entry</h3>
            <p style={{ opacity: 0.8 }}>Accurate typing from images, PDFs, or handwritten notes</p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '2rem',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔍</h3>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Virtual Assistant</h3>
            <p style={{ opacity: 0.8 }}>Internet research, email collection, and more</p>
          </div>
        </div>

        {/* PRICING SECTION */}
        <div style={{ marginTop: '4rem' }}>
          <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
            Pricing Packages 💰
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '2rem',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Basic</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>$10</p>
              <p style={{ opacity: 0.8 }}>5 Pages</p>
              <p style={{ opacity: 0.8 }}>24hr Delivery</p>
              <a href="/contact" style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.8rem 2rem',
                background: '#667eea',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px'
              }}>Get Started</a>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.08)',
              padding: '2rem',
              borderRadius: '10px',
              border: '2px solid #667eea',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Standard</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>$25</p>
              <p style={{ opacity: 0.8 }}>15 Pages</p>
              <p style={{ opacity: 0.8 }}>48hr Delivery</p>
              <a href="/contact" style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.8rem 2rem',
                background: '#667eea',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px'
              }}>Get Started</a>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '2rem',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Premium</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>$50</p>
              <p style={{ opacity: 0.8 }}>30+ Pages</p>
              <p style={{ opacity: 0.8 }}>3 Days Delivery</p>
              <a href="/contact" style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.8rem 2rem',
                background: '#667eea',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px'
              }}>Get Started</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}