const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function KardaV2() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 40) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 150, 300, 450], [0.04, 0.12, 0.06, 0.1], { extrapolateRight: 'clamp' });

  const orderScale = interpolate(frame, [210, 250], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const qrScale = interpolate(frame, [170, 205], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #0f0a00 0%, #150d00 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '25%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 700, height: 700, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(245,158,11,' + glow + ') 0%, transparent 65%)',
      pointerEvents: 'none',
    }}),

    frame < 155 && React.createElement('div', {
      style: {
        opacity: fade(0, 22), transform: 'translateY(' + up(0, 22) + 'px)',
        textAlign: 'center', position: 'absolute', top: '11%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('p', { style: { fontSize: 56, fontWeight: 800, color: '#ef4444', margin: 0, lineHeight: 1.1 } },
        'Cardápio impresso.'
      ),
      React.createElement('p', { style: { opacity: fade(16, 36), fontSize: 56, fontWeight: 800, color: '#ef4444', margin: '8px 0 0', lineHeight: 1.1 } },
        'Comanda no papel.'
      ),
      React.createElement('p', { style: { opacity: fade(32, 52), fontSize: 42, fontWeight: 700, color: 'white', margin: '20px 0 0', lineHeight: 1.1 } },
        'Em 2026?'
      )
    ),

    frame >= 55 && frame < 155 && React.createElement('div', {
      style: { position: 'absolute', top: '52%', width: '100%', textAlign: 'center', padding: '0 72px' }
    },
      React.createElement('p', { style: { opacity: fade(55, 75), transform: 'translateY(' + up(55, 75) + 'px)', fontSize: 34, color: '#ef4444', fontWeight: 700, margin: '0 0 16px' } },
        '✕ Erro na comanda'
      ),
      React.createElement('p', { style: { opacity: fade(80, 100), transform: 'translateY(' + up(80, 100) + 'px)', fontSize: 34, color: '#ef4444', fontWeight: 700, margin: '0 0 16px' } },
        '✕ Garçom vai e volta 3x'
      ),
      React.createElement('p', { style: { opacity: fade(105, 125), transform: 'translateY(' + up(105, 125) + 'px)', fontSize: 34, color: '#ef4444', fontWeight: 700, margin: 0 } },
        '✕ Cardápio desatualizado'
      )
    ),

    frame >= 155 && frame < 375 && React.createElement('div', {
      style: {
        opacity: fade(155, 182), transform: 'translateY(' + up(155, 182) + 'px)',
        textAlign: 'center', position: 'absolute', top: '16%', width: '100%', padding: '0 72px',
      }
    },
      // QR code icon
      React.createElement('div', { style: {
        margin: '0 auto 32px',
        transform: 'scale(' + qrScale + ')',
        width: 100, height: 100, borderRadius: 16,
        background: 'rgba(245,158,11,0.12)', border: '2px solid rgba(245,158,11,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }},
        React.createElement('svg', { width: 60, height: 60, viewBox: '0 0 24 24', fill: 'none' },
          React.createElement('rect', { x: 2, y: 2, width: 9, height: 9, rx: 1, stroke: '#fbbf24', strokeWidth: 2 }),
          React.createElement('rect', { x: 13, y: 2, width: 9, height: 9, rx: 1, stroke: '#fbbf24', strokeWidth: 2 }),
          React.createElement('rect', { x: 2, y: 13, width: 9, height: 9, rx: 1, stroke: '#fbbf24', strokeWidth: 2 }),
          React.createElement('rect', { x: 4, y: 4, width: 5, height: 5, fill: '#fbbf24' }),
          React.createElement('rect', { x: 15, y: 4, width: 5, height: 5, fill: '#fbbf24' }),
          React.createElement('rect', { x: 4, y: 15, width: 5, height: 5, fill: '#fbbf24' }),
          React.createElement('path', { d: 'M13 13h2v2h-2zM17 13h4v2h-4zM15 17h6v2h-6zM13 19h2v2h-2z', fill: '#fbbf24' })
        )
      ),

      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: 'white', margin: '0 0 10px', lineHeight: 1.1 } },
        'Cliente pede'
      ),
      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: '#fbbf24', margin: '0 0 28px', lineHeight: 1.1 } },
        'pelo celular'
      ),

      // order notification
      React.createElement('div', { style: {
        margin: '0 auto',
        transform: 'scale(' + orderScale + ')',
        background: 'rgba(245,158,11,0.12)', border: '2px solid rgba(245,158,11,0.4)',
        borderRadius: 20, padding: '20px 36px', maxWidth: 680,
      }},
        React.createElement('p', { style: { fontSize: 26, color: '#fbbf24', margin: '0 0 6px', fontWeight: 600 } },
          'Novo pedido — Mesa 7'
        ),
        React.createElement('p', { style: { fontSize: 24, color: '#fde68a', margin: 0 } },
          '1x Hamburguer · 2x Batata · 1x Suco'
        )
      ),
      React.createElement('p', { style: { opacity: fade(260, 285), fontSize: 28, color: '#fde68a', marginTop: 24 } },
        'cozinha recebe na hora'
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
      React.createElement('p', { style: { fontSize: 36, fontWeight: 800, color: 'white', margin: '0 0 8px' } }, 'Karda'),
      React.createElement('div', {
        style: {
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          borderRadius: 20, padding: '22px 56px',
        }
      },
        React.createElement('span', { style: { fontSize: 32, fontWeight: 800, color: 'white' } },
          'karda.guebly.com.br'
        )
      ),
      React.createElement('p', { style: { fontSize: 26, color: '#94a3b8', margin: 0 } },
        'Comente KARDA'
      )
    )
  );
}
module.exports = { KardaV2 };
