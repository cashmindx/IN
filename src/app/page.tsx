
'use client';

import React from 'react';

export default function Home() {
  const startApp = () => {
    // In a real app, you might navigate to another page
    // For example: window.location.href = '/signup';
    alert('Let’s get started!');
  };

  const pageStyle: React.CSSProperties = {
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const hrStyle: React.CSSProperties = {
    margin: '20px 0',
    width: '50%',
    border: '0',
    borderTop: '1px solid hsl(var(--border))'
  };

  const ulStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    fontSize: '1.1em'
  };

  const buttonStyle: React.CSSProperties = {
    marginTop: '20px',
    padding: '12px 24px',
    backgroundColor: 'hsl(var(--primary))',
    color: 'hsl(var(--primary-foreground))',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.2em',
    cursor: 'pointer'
  };

  return (
    <div style={pageStyle}>
      <h1>💬 InFlowCash</h1>
      <h2>Your Business Growth Partner</h2>
      
      <p>💡 Turn your idea into income</p>
      <p>💤 Earn while you sleep</p>
      <p>📈 Grow your business faster</p>
      <p>🎯 Turn your hobby into profit</p>
      
      <hr style={hrStyle} />
      
      <ul style={ulStyle}>
        <li>✅ Step-by-step plans</li>
        <li>✅ Proven customer growth strategies</li>
        <li>✅ Passive income made simple</li>
      </ul>
      
      <button onClick={startApp} style={buttonStyle}>
        🚀 Let's Start Building Your Success!
      </button>
    </div>
  );
}
