'use client'

import type React from 'react'

/**
 * Free-plan directory. The catalogue count is real; only providers Relay has
 * sent this workspace can be opened. Pro renders RelayDirectory instead.
 */
export default function RelayDirectorySoon({
  app,
  onNavigate,
  onOpenProvider,
}: {
  app?: { data?: { catalog?: { TOTAL?: number; providers?: Array<{ id: string; name: string; kind?: string; cat?: string; hq?: string }> } } }
  onNavigate?: (page: string, params?: Record<string, unknown>) => void
  onOpenProvider?: (id: string, from: string) => void
}) {
  const total = app?.data?.catalog?.TOTAL ?? 0
  const mine = app?.data?.catalog?.providers ?? []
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
      <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 500, letterSpacing: '-0.02em' }}>Directory</h1>
      <p style={{ margin: '10px 0 0', maxWidth: '560px', fontSize: '13.5px', lineHeight: 1.55, color: '#8a8f98' }}>
        {total > 0 ? `${total} providers are in the catalogue. ` : 'The catalogue is on Pro. '}
        Pro is $20 a month and opens all of them. On Free, a provider stays open once Relay sends it — you can view it
        and compare it any time.
      </p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '18px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => onNavigate?.('settings', { section: 'billing' })}
          style={btn(true)}
        >
          Upgrade · $20/month
        </button>
        <button
          type="button"
          onClick={() => onNavigate?.('requests', { view: 'sourcing', compose: true })}
          style={btn(false)}
        >
          Find a partner
        </button>
      </div>
      <div style={{ marginTop: '28px', fontSize: '13px', fontWeight: 500 }}>Your providers</div>
      {mine.length === 0 ? (
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: '#62666d', maxWidth: '480px' }}>
          None yet. Ask Relay for a collections provider, a bank, or anything else. When we reply with options, those
          providers unlock here.
        </p>
      ) : (
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '640px' }}>
          {mine.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => (onOpenProvider ? onOpenProvider(p.id, 'directory') : onNavigate?.('provider', { id: p.id, from: 'directory' }))}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '10px',
                border: 0,
                background: 'rgba(255,255,255,.03)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.06)',
                color: '#f7f8f8',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '13.5px', fontWeight: 500 }}>{p.name}</div>
              <div style={{ marginTop: '3px', fontSize: '12px', color: '#8a8f98' }}>
                {[p.cat, p.hq].filter(Boolean).join(' · ') || 'Unlocked for you'}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function btn(solid: boolean): React.CSSProperties {
  return {
    height: '32px',
    padding: '0 14px',
    border: 0,
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    color: solid ? '#0f1011' : '#d4d6da',
    background: solid ? '#f7f8f8' : 'transparent',
    boxShadow: solid ? 'none' : 'inset 0 0 0 1px rgba(255,255,255,.1)',
  }
}
