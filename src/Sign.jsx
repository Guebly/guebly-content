const { useCurrentFrame, interpolate, Easing, AbsoluteFill } = require('remotion');
const React = require('react');

function Sign() {
  const frame = useCurrentFrame();

  const logoFade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoY = interpolate(frame, [0, 20], [30, 0], { extrapolateRight: 'clamp' });
  const taglineFade = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [30, 55], [20, 0], { extrapolateRight: 'clamp' });
  const icpFade = interpolate(frame, [65, 90], [0, 1], { extrapolateRight: 'clamp' });
  const icpY = interpolate(frame, [65, 90], [15, 0], { extrapolateRight: 'clamp' });
  const ctaFade = interpolate(frame, [110, 135], [0, 1], { extrapolateRight: 'clamp' });
  const ctaScale = interpolate(frame, [110, 145], [0.8, 1], { extrapolateRight: 'clamp' });
  const bgGlow = interpolate(frame, [0, 150, 300, 450], [0, 0.08, 0.04, 0.1], { extrapolateRight: 'clamp' });

  return React.createElement(AbsoluteFill, {
    style: {
      background: '#0a0a0f',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
    }
  },
    React.createElement('div', {
      style: {
        position: 'absolute', top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,' + bgGlow + ') 0%, transparent 70%)',
        pointerEvents: 'none',
      }
    }),
    React.createElement('div', {
      style: {
        opacity: logoFade,
        transform: 'translateY(' + logoY + 'px)',
        marginBottom: 60,
        display: 'flex', alignItems: 'center', gap: 16,
      }
    },
      React.createElement('div', {
        style: {
          width: 64, height: 64, borderRadius: 16,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }
      },
        React.createElement('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'none' },
          React.createElement('path', { d: 'M9 12l2 2 4-4', stroke: 'white', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
          React.createElement('path', { d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z', stroke: 'white', strokeWidth: 2 })
        )
      ),
      React.createElement('span', {
        style: { fontSize: 52, fontWeight: 700, color: 'white', letterSpacing: -2 }
      }, 'Sign')
    ),
    React.createElement('div', {
      style: {
        opacity: taglineFade,
        transform: 'translateY(' + taglineY + 'px)',
        textAlign: 'center', marginBottom: 24,
      }
    },
      React.createElement('p', {
        style: { fontSize: 38, fontWeight: 600, color: 'white', margin: 0, lineHeight: 1.2 }
      }, 'Assine contratos'),
      React.createElement('p', {
        style: { fontSize: 38, fontWeight: 600, color: '#a5b4fc', margin: 0, lineHeight: 1.2 }
      }, 'pelo celular')
    ),
    React.createElement('div', {
      style: {
        opacity: icpFade,
        transform: 'translateY(' + icpY + 'px)',
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 80,
        background: 'rgba(99,102,241,0.15)',
        border: '1px solid rgba(99,102,241,0.4)',
        borderRadius: 100, padding: '12px 24px',
      }
    },
      React.createElement('div', {
        style: { width: 8, height: 8, borderRadius: '50%', background: '#6366f1' }
      }),
      React.createElement('span', {
        style: { fontSize: 22, color: '#c7d2fe', letterSpacing: 1 }
      }, 'Certificado ICP-Brasil')
    ),
    React.createElement('div', {
      style: {
        opacity: ctaFade,
        transform: 'scale(' + ctaScale + ') translateY(' + interpolate(ctaFade, [0,1], [20, 0], { extrapolateRight: 'clamp' }) + 'px)',
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        borderRadius: 16, padding: '20px 48px',
      }
    },
      React.createElement('span', {
        style: { fontSize: 28, fontWeight: 700, color: 'white' }
      }, 'sign.guebly.com.br')
    )
  );
}

module.exports = { Sign };
