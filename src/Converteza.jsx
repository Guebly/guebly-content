const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');
function Converteza() {
  const frame = useCurrentFrame();
  const logoFade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoY = interpolate(frame, [0, 20], [30, 0], { extrapolateRight: 'clamp' });
  const taglineFade = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [30, 55], [20, 0], { extrapolateRight: 'clamp' });
  const subFade = interpolate(frame, [65, 90], [0, 1], { extrapolateRight: 'clamp' });
  const subY = interpolate(frame, [65, 90], [15, 0], { extrapolateRight: 'clamp' });
  const ctaFade = interpolate(frame, [110, 135], [0, 1], { extrapolateRight: 'clamp' });
  const ctaScale = interpolate(frame, [110, 145], [0.8, 1], { extrapolateRight: 'clamp' });
  const bgGlow = interpolate(frame, [0, 150, 300, 450], [0, 0.08, 0.04, 0.1], { extrapolateRight: 'clamp' });
  // Funil: 3 camadas que caem de cima pra baixo
  const f1 = interpolate(frame, [60, 85], [0, 1], { extrapolateRight: 'clamp' });
  const f2 = interpolate(frame, [75, 100], [0, 1], { extrapolateRight: 'clamp' });
  const f3 = interpolate(frame, [90, 115], [0, 1], { extrapolateRight: 'clamp' });
  return React.createElement(AbsoluteFill, {
    style: { background: '#0a0a0f', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }
  },
    React.createElement('div', { style: { position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,' + bgGlow + ') 0%, transparent 70%)', pointerEvents: 'none' } }),
    React.createElement('div', { style: { opacity: logoFade, transform: 'translateY(' + logoY + 'px)', marginBottom: 50, display: 'flex', alignItems: 'center', gap: 16 } },
      React.createElement('div', { style: { width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        React.createElement('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'none' },
          React.createElement('path', { d: 'M3 6h18M3 12h14M3 18h10', stroke: 'white', strokeWidth: 2.5, strokeLinecap: 'round' })
        )
      ),
      React.createElement('span', { style: { fontSize: 48, fontWeight: 700, color: 'white', letterSpacing: -2 } }, 'Converteza')
    ),
    React.createElement('div', { style: { opacity: taglineFade, transform: 'translateY(' + taglineY + 'px)', textAlign: 'center', marginBottom: 24 } },
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: 'white', margin: 0, lineHeight: 1.2 } }, 'Seu time fecha mais'),
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: '#a5b4fc', margin: 0, lineHeight: 1.2 } }, 'com menos esforço')
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px)', marginBottom: 50, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' } },
      React.createElement('div', { style: { width: 220 * f1, height: 36, background: 'rgba(99,102,241,0.6)', borderRadius: 4, transition: 'width 0.3s' } }),
      React.createElement('div', { style: { width: 160 * f2, height: 36, background: 'rgba(99,102,241,0.4)', borderRadius: 4 } }),
      React.createElement('div', { style: { width: 100 * f3, height: 36, background: 'rgba(99,102,241,0.25)', borderRadius: 4 } })
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 70, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.4)', borderRadius: 100, padding: '12px 24px' } },
      React.createElement('span', { style: { fontSize: 22, color: '#c7d2fe' } }, 'CRM de vendas sem treinamento')
    ),
    React.createElement('div', { style: { opacity: ctaFade, transform: 'scale(' + ctaScale + ')', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 16, padding: '20px 48px' } },
      React.createElement('span', { style: { fontSize: 26, fontWeight: 700, color: 'white' } }, 'converteza.guebly.com.br')
    )
  );
}
module.exports = { Converteza };
