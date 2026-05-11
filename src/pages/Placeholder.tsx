export default function Placeholder({ title }: { title: string }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: 'calc(100vh - 80px)',
      textAlign: 'center',
      padding: '2rem'
    }} className="animate-fade-in">
      <h1 className="text-cyan" style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px' }}>
        This page is currently under development. We are working hard to bring you comprehensive career guidance resources for this section.
      </p>
    </div>
  );
}
