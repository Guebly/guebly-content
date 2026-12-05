const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');
function Karda() {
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
  // Prato → check
  const checkProgress = interpolate(frame, [100, 140], [0, 1], { extrapolateRight: 'clamp' });
  const plateScale = interpolate(frame, [60, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return React.createElement(AbsoluteFill, {
    style: { background: '#0f0a00', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }
  },
    React.createElement('div', { style: { position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,' + bgGlow + ') 0%, transparent 70%)', pointerEvents: 'none' } }),
    React.createElement('div', { style: { opacity: logoFade, transform: 'translateY(' + logoY + 'px)', marginBottom: 50, display: 'flex', alignItems: 'center', gap: 16 } },
      React.createElement('div', { style: { width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        React.createElement('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'none' },
          React.createElement('circle', { cx: 12, cy: 12, r: 9, stroke: 'white', strokeWidth: 2 }),
          React.createElement('path', { d: 'M8 12h8M12 8v8', stroke: 'white', strokeWidth: 2, strokeLinecap: 'round' })
        )
      ),
      React.createElement('span', { style: { fontSize: 52, fontWeight: 700, color: 'white', letterSpacing: -2 } }, 'Karda')
    ),
    React.createElement('div', { style: { opacity: taglineFade, transform: 'translateY(' + taglineY + 'px)', textAlign: 'center', marginBottom: 24 } },
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: 'white', margin: 0, lineHeight: 1.2 } }, 'Cardápio digital'),
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: '#fcd34d', margin: 0, lineHeight: 1.2 } }, 'em 5 minutos')
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px) scale(' + plateScale + ')', marginBottom: 24 } },
      React.createElement('svg', { width: 120, height: 120, viewBox: '0 0 120 120' },
        React.createElement('circle', { cx: 60, cy: 60, r: 50, fill: 'rgba(245,158,11,0.15)', stroke: 'rgba(245,158,11,0.5)', strokeWidth: 2 }),
        React.createElement('circle', { cx: 60, cy: 60, r: 35, fill: 'rgba(245,158,11,0.1)', stroke: 'rgba(245,158,11,0.3)', strokeWidth: 1.5 }),
        checkProgress > 0.1 && React.createElement('path', { d: 'M42 62l12 12 24-24', stroke: '#f59e0b', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: checkProgress })
      )
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 70, background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)', borderRadius: 100, padding: '12px 24px' } },
      React.createElement('span', { style: { fontSize: 22, color: '#fde68a' } }, 'Receba pedidos sem comissão')
    ),
    React.createElement('div', { style: { opacity: ctaFade, transform: 'scale(' + ctaScale + ')', background: 'linear-gradient(135deg, #f59e0b, #d97706)', borderRadius: 16, padding: '20px 48px' } },
      React.createElement('span', { style: { fontSize: 28, fontWeight: 700, color: 'white' } }, 'karda.guebly.com.br')
    )
  );
}
module.exports = { Karda };
