const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function ConvertezaV2() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 40) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 150, 300, 450], [0.04, 0.14, 0.06, 0.1], { extrapolateRight: 'clamp' });

  const dots = [
    { x: 180, y: 0, delay: 60 },
    { x: 500, y: -30, delay: 70 },
    { x: 820, y: 20, delay: 80 },
    { x: 300, y: 80, delay: 90 },
    { x: 680, y: 100, delay: 100 },
  ];

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #09090f 0%, #0a0d1a 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '25%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 700, height: 700, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(99,102,241,' + glow + ') 0%, transparent 65%)',
      pointerEvents: 'none',
    }}),

    frame < 155 && React.createElement('div', {
      style: {
        opacity: fade(0, 22), transform: 'translateY(' + up(0, 22) + 'px)',
        textAlign: 'center', position: 'absolute', top: '11%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('p', { style: { fontSize: 56, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.1 } },
        'Lead parado há 90 dias.'
      ),
      React.createElement('p', { style: { opacity: fade(18, 38), fontSize: 56, fontWeight: 800, color: '#ef4444', margin: '12px 0 0', lineHeight: 1.1 } },
        'Ninguém retomou.'
      )
    ),

    frame >= 50 && frame < 155 && React.createElement('div', {
      style: { position: 'absolute', top: '48%', width: '100%', textAlign: 'center', padding: '0 72px' }
    },
      dots.map((d, i) =>
        React.createElement('div', { key: i, style: {
          display: 'inline-block',
          opacity: fade(d.delay, d.delay + 20) * (1 - fade(130, 155)),
          margin: '12px',
          width: 16, height: 16, borderRadius: '50%',
          background: i === 0 ? '#ef4444' : 'rgba(148,163,184,0.4)',
        }})
      ),
      React.createElement('p', { style: { opacity: fade(110, 130), fontSize: 30, color: '#94a3b8', marginTop: 20 } },
        '30% dos leads se perdem por falta de follow-up'
      )
    ),

    frame >= 155 && frame < 375 && React.createElement('div', {
      style: {
        opacity: fade(155, 185), transform: 'translateY(' + up(155, 185) + 'px)',
        textAlign: 'center', position: 'absolute', top: '16%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('div', { style: {
        margin: '0 auto 36px',
        background: 'rgba(99,102,241,0.12)', border: '2px solid rgba(99,102,241,0.5)',
        borderRadius: 20, padding: '24px 36px', maxWidth: 700,
        transform: 'scale(' + interpolate(frame, [200, 240], [0.9, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }) + ')',
      }},
        React.createElement('p', { style: { fontSize: 28, color: '#a5b4fc', margin: '0 0 8px', fontWeight: 600 } },
          'ALERTA Converteza'
        ),
        React.createElement('p', { style: { fontSize: 36, color: 'white', margin: 0, fontWeight: 700 } },
          'Hora de retomar com Carlos'
        ),
        React.createElement('p', { style: { opacity: fade(230, 255), fontSize: 24, color: '#94a3b8', margin: '8px 0 0' } },
          'parado 90 dias · consultoria de gestão'
        )
      ),
      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: 'white', margin: '0 0 12px', lineHeight: 1.1 } },
        'CRM que avisa'
      ),
      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: '#a5b4fc', margin: 0, lineHeight: 1.1 } },
        'na hora certa'
      ),
      React.createElement('p', { style: { opacity: fade(260, 285), fontSize: 28, color: '#c7d2fe', marginTop: 20 } },
        'sem treinamento. em 10 minutos.'
      )
    ),

    frame >= 375 && React.createElement('div', {
      style: {
        opacity: fade(375, 410),
        transform: 'scale(' + interpolate(frame, [375, 420], [0.85, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }) + ')',
        position: 'absolute', bottom: '12%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
      }
    },
      React.createElement('p', { style: { fontSize: 36, fontWeight: 800, color: 'white', margin: '0 0 8px' } }, 'Converteza'),
      React.createElement('div', {
        style: {
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: 20, padding: '22px 56px',
        }
      },
        React.createElement('span', { style: { fontSize: 28, fontWeight: 800, color: 'white' } },
          'converteza.guebly.com.br'
        )
      ),
      React.createElement('p', { style: { fontSize: 26, color: '#94a3b8', margin: 0 } },
        'Comente CRM'
      )
    )
  );
}
module.exports = { ConvertezaV2 };
