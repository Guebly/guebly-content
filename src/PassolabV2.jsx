const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function PassolabV2() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 40) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 150, 300, 450], [0.04, 0.12, 0.06, 0.1], { extrapolateRight: 'clamp' });

  const protocols = ['ABLLS-R', 'VB-MAPP', 'CARS'];
  const checkItems = [
    { label: 'Coleta por tentativa', delay: 190 },
    { label: 'Curva de aprendizagem', delay: 215 },
    { label: 'Relatório automático p/ família', delay: 240 },
  ];

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #060f0a 0%, #0a150f 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '25%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 700, height: 700, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(16,185,129,' + glow + ') 0%, transparent 65%)',
      pointerEvents: 'none',
    }}),

    frame < 155 && React.createElement('div', {
      style: {
        opacity: fade(0, 22), transform: 'translateY(' + up(0, 22) + 'px)',
        textAlign: 'center', position: 'absolute', top: '11%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('p', { style: { fontSize: 58, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.1 } },
        'Protocolo ABA'
      ),
      React.createElement('p', { style: { fontSize: 58, fontWeight: 800, color: '#ef4444', margin: '8px 0 0', lineHeight: 1.1 } },
        'no papel em 2026?'
      )
    ),

    frame >= 50 && frame < 155 && React.createElement('div', {
      style: { position: 'absolute', top: '46%', width: '100%', textAlign: 'center', padding: '0 72px' }
    },
      React.createElement('p', { style: { opacity: fade(50, 70), transform: 'translateY(' + up(50, 70) + 'px)', fontSize: 36, color: '#ef4444', fontWeight: 700, margin: '0 0 16px' } },
        '✕ Planilhas perdendo dados'
      ),
      React.createElement('p', { style: { opacity: fade(74, 94), transform: 'translateY(' + up(74, 94) + 'px)', fontSize: 36, color: '#ef4444', fontWeight: 700, margin: '0 0 16px' } },
        '✕ Relatório feito na mão'
      ),
      React.createElement('p', { style: { opacity: fade(98, 118), transform: 'translateY(' + up(98, 118) + 'px)', fontSize: 36, color: '#ef4444', fontWeight: 700, margin: 0 } },
        '✕ Sistema genérico sem ABA'
      )
    ),

    frame >= 155 && frame < 375 && React.createElement('div', {
      style: {
        opacity: fade(155, 182), transform: 'translateY(' + up(155, 182) + 'px)',
        textAlign: 'center', position: 'absolute', top: '14%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('div', { style: {
        display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 36,
      }},
        protocols.map((p, i) =>
          React.createElement('div', { key: i, style: {
            opacity: fade(165 + i * 18, 183 + i * 18),
            background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.5)',
            borderRadius: 100, padding: '10px 22px',
          }},
            React.createElement('span', { style: { fontSize: 24, color: '#6ee7b7', fontWeight: 700 } }, p)
          )
        )
      ),
      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: 'white', margin: '0 0 10px', lineHeight: 1.1 } },
        'Feito para ABA.'
      ),
      React.createElement('p', { style: { fontSize: 50, fontWeight: 800, color: '#6ee7b7', margin: '0 0 36px', lineHeight: 1.1 } },
        'Não adaptado.'
      ),
      React.createElement('div', { style: { textAlign: 'left', display: 'inline-block' } },
        checkItems.map((item, i) =>
          React.createElement('div', { key: i, style: {
            opacity: fade(item.delay, item.delay + 22),
            transform: 'translateY(' + up(item.delay, item.delay + 22, 20) + 'px)',
            display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14,
          }},
            React.createElement('div', { style: {
              width: 28, height: 28, borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }},
              React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none' },
                React.createElement('path', { d: 'M5 12l4 4L19 7', stroke: 'white', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' })
              )
            ),
            React.createElement('span', { style: { fontSize: 28, color: '#d1fae5', fontWeight: 600 } }, item.label)
          )
        )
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
      React.createElement('p', { style: { fontSize: 36, fontWeight: 800, color: 'white', margin: '0 0 8px' } }, 'Passolab'),
      React.createElement('div', {
        style: {
          background: 'linear-gradient(135deg, #10b981, #059669)',
          borderRadius: 20, padding: '22px 56px',
        }
      },
        React.createElement('span', { style: { fontSize: 26, fontWeight: 800, color: 'white' } },
          'app.passolab.guebly.com.br'
        )
      ),
      React.createElement('p', { style: { fontSize: 26, color: '#94a3b8', margin: 0 } },
        'Comente PASSO'
      )
    )
  );
}
module.exports = { PassolabV2 };
