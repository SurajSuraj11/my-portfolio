export default function Blog() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', textAlign: 'center', marginTop: '3rem' }}>
        My Blog 📝
      </h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', opacity: 0.8 }}>
        Tips, book notes, and lessons from my journey.
      </p>
    </div>
  );
}