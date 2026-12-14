'use client'

/**
 * Stand-in for the dashboard Directory until the provider catalogue is confirmed.
 * Flip NEXT_PUBLIC_DIRECTORY_LIVE to bring RelayDirectory back.
 */
export default function RelayDirectorySoon({
  onNavigate,
}: {
  onNavigate?: (page: string, params?: Record<string, unknown>) => void
}) {
  return (
    <div
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '36px 40px 104px',
        fontFamily: 'Geist,system-ui,sans-serif',
        color: '#f7f8f8',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 500, letterSpacing: '-0.02em' }}>Directory</h1>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 500,
            padding: '1px 6px',
            borderRadius: '5px',
            color: '#d4d6da',
            background: 'rgba(255,255,255,.08)',
          }}
        >
          Coming soon
        </span>
      </div>
      <p style={{ margin: '10px 0 0', maxWidth: '520px', fontSize: '13.5px', lineHeight: 1.55, color: '#8a8f98' }}>
        We’re confirming providers before the catalogue opens. You can already ask Relay to find a partner, and we’ll
        come back with vetted options.
      </p>
      <button
        type="button"
        onClick={() => onNavigate?.('requests', { view: 'sourcing', compose: true })}
        style={{
          marginTop: '18px',
          height: '32px',
          padding: '0 14px',
          border: 0,
          borderRadius: '8px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#0f1011',
          background: '#f7f8f8',
          cursor: 'pointer',
        }}
      >
        Find a partner
      </button>
    </div>
  )
}
