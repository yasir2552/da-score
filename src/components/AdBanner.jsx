import React, { useEffect, useRef } from 'react';

export default function AdBanner() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // React StrictMode altında çift yüklemeyi önlemek için temizle
    container.innerHTML = '';

    window.atOptions = {
      key: 'cefd11be6c426b232dfd8e717c4e153d',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {}
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bauval.org/22/cefd11be6c426b232dfd8e717c4e153d';

    container.appendChild(script);

    return () => {
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <div style={{
      maxWidth: 1200,
      margin: '20px auto 10px',
      padding: '10px 12px',
      textAlign: 'center',
      overflowX: 'auto',
      borderRadius: 12,
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 110,
      gap: 6
    }}>
      <span style={{
        fontSize: '0.68rem',
        fontWeight: 700,
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        opacity: 0.6
      }}>
        REKLAM
      </span>
      <div
        ref={containerRef}
        style={{
          width: 728,
          maxWidth: '100%',
          minHeight: 90,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      />
    </div>
  );
}
