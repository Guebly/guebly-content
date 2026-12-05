const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function SignV2() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 40) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 100, 200, 300, 450], [0.04, 0.12, 0.06, 0.14, 0.08], { extrapolateRight: 'clamp' });
  const checkScale = interpolate(frame, [200, 240], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #09090f 0%, #0d0d1a 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '20%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 700, height: 700, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(99,102,241,' + glow + ') 0%, transparent 65%)',
      pointerEvents: 'none',
    }}),

    frame < 155 && React.createElement('div', {
      style: {
        opacity: fade(0, 20), transform: 'translateY(' + up(0, 20) + 'px)',
        textAlign: 'center', position: 'absolute', top: '12%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('p', { style: { fontSize: 58, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.1 } },
        'Seu cliente ainda imprime pra assinar?'
      )
    ),

    frame >= 50 && frame < 155 && React.createElement('div', {
      style: { position: 'absolute', top: '44%', width: '100%', padding: '0 72px', textAlign: 'center' }
    },
      React.createElement('p', { style: { opacity: fade(50, 68), transform: 'translateY(' + up(50, 68) + 'px)', fontSize: 38, color: '#ef4444', fontWeight: 700, margin: '0 0 20px' } },
        '✕ Reconhecimento de firma'
      ),
      React.createElement('p', { style: { opacity: fade(72, 90), transform: 'translateY(' + up(72, 90) + 'px)', fontSize: 38, color: '#ef4444', fontWeight: 700, margin: '0 0 20px' } },
        '✕ Correios. Semanas de espera.'
      ),
      React.createElement('p', { style: { opacity: fade(94, 112), transform: 'translateY(' + up(94, 112) + 'px)', fontSize: 38, color: '#ef4444', fontWeight: 700, margin: 0 } },
        '✕ Cliente some antes de assinar'
      )
    ),

    frame >= 155 && frame < 375 && React.createElement('div', {
      style: {
        opacity: fade(155, 185), transform: 'translateY(' + up(155, 185) + 'px)',
        textAlign: 'center', position: 'absolute', top: '18%', width: '100%', padding: '0 72px',
      }
    },
      React.createElement('div', { style: {
        margin: '0 auto 40px', width: 90, height: 150,
        border: '4px solid #6366f1', borderRadius: 18,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(99,102,241,0.08)',
      }},
        React.createElement('div', { style: {
          transform: 'scale(' + checkScale + ')',
          width: 56, height: 56, borderRadius: '50%',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }},
          React.createElement('svg', { width: 32, height: 32, viewBox: '0 0 24 24', fill: 'none' },
            React.createElement('path', { d: 'M5 12l4 4L19 7', stroke: 'white', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' })
          )
        )
      ),
      React.createElement('p', { style: { fontSize: 54, fontWeight: 800, color: 'white', margin: '0 0 12px', lineHeight: 1.1 } },
        'Cliente assina'
      ),
      React.createElement('p', { style: { fontSize: 54, fontWeight: 800, color: '#a5b4fc', margin: '0 0 24px', lineHeight: 1.1 } },
        'em 2 minutos'
      ),
      React.createElement('p', { style: { opacity: fade(230, 260), fontSize: 30, color: '#c7d2fe', margin: 0 } },
        'pelo celular. sem imprimir.'
      ),
      React.createElement('div', { style: {
        opacity: fade(270, 300), margin: '32px auto 0',
        display: 'inline-flex', alignItems: 'center', gap: 12,
        background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.4)',
        borderRadius: 100, padding: '14px 28px',
      }},
        React.createElement('div', { style: { width: 10, height: 10, borderRadius: '50%', background: '#6366f1' } }),
        React.createElement('span', { style: { fontSize: 24, color: '#c7d2fe' } },
          'Certificado ICP-Brasil incluso'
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
      React.createElement('p', { style: { fontSize: 36, fontWeight: 800, color: 'white', margin: '0 0 8px' } }, 'Sign'),
      React.createElement('div', {
        style: {
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: 20, padding: '22px 56px',
        }
      },
        React.createElement('span', { style: { fontSize: 32, fontWeight: 800, color: 'white' } },
          'sign.guebly.com.br'
        )
      ),
      React.createElement('p', { style: { fontSize: 26, color: '#94a3b8', margin: 0 } },
        'Comente SIGN'
      )
    )
  );
}
module.exports = { SignV2 };
