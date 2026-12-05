const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');
function Passolab() {
  const frame = useCurrentFrame();
  const logoFade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoY = interpolate(frame, [0, 20], [30, 0], { extrapolateRight: 'clamp' });
  const taglineFade = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [30, 55], [20, 0], { extrapolateRight: 'clamp' });
  const subFade = interpolate(frame, [65, 90], [0, 1], { extrapolateRight: 'clamp' });
  const subY = interpolate(frame, [65, 90], [15, 0], { extrapolateRight: 'clamp' });
  const ctaFade = interpolate(frame, [110, 135], [0, 1], { extrapolateRight: 'clamp' });
  const ctaScale = interpolate(frame, [110, 145], [0.8, 1], { extrapolateRight: 'clamp' });
  const bgGlow = interpolate(frame, [0, 150, 300, 450], [0, 0.07, 0.04, 0.09], { extrapolateRight: 'clamp' });
  // Curva de evolução: SVG path animado
  const curveProgress = interpolate(frame, [60, 130], [0, 1], { extrapolateRight: 'clamp' });
  const dotX = 40 + curveProgress * 180;
  const dotY = 90 - curveProgress * 60;
  return React.createElement(AbsoluteFill, {
    style: { background: '#060f0a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }
  },
    React.createElement('div', { style: { position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,' + bgGlow + ') 0%, transparent 70%)', pointerEvents: 'none' } }),
    React.createElement('div', { style: { opacity: logoFade, transform: 'translateY(' + logoY + 'px)', marginBottom: 50, display: 'flex', alignItems: 'center', gap: 16 } },
      React.createElement('div', { style: { width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        React.createElement('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'none' },
          React.createElement('path', { d: 'M9 11l3 3L22 4', stroke: 'white', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
          React.createElement('path', { d: 'M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11', stroke: 'white', strokeWidth: 2, strokeLinecap: 'round' })
        )
      ),
      React.createElement('span', { style: { fontSize: 48, fontWeight: 700, color: 'white', letterSpacing: -2 } }, 'Passolab')
    ),
    React.createElement('div', { style: { opacity: taglineFade, transform: 'translateY(' + taglineY + 'px)', textAlign: 'center', marginBottom: 24 } },
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: 'white', margin: 0, lineHeight: 1.2 } }, 'Protocolos ABA'),
      React.createElement('p', { style: { fontSize: 36, fontWeight: 600, color: '#6ee7b7', margin: 0, lineHeight: 1.2 } }, 'no celular')
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px)', marginBottom: 24 } },
      React.createElement('svg', { width: 260, height: 110, viewBox: '0 0 260 110' },
        React.createElement('path', { d: 'M40 90 Q80 80 110 65 Q150 45 180 30 Q210 20 220 30', stroke: 'rgba(16,185,129,0.3)', strokeWidth: 2, fill: 'none', strokeDasharray: '4 4' }),
        React.createElement('path', {
          d: 'M40 90 Q80 80 110 65 Q150 45 180 30 Q210 20 220 30',
          stroke: '#10b981', strokeWidth: 3, fill: 'none',
          strokeDasharray: 300,
          strokeDashoffset: 300 - curveProgress * 300
        }),
        React.createElement('circle', { cx: dotX, cy: dotY, r: 7, fill: '#10b981', opacity: subFade })
      )
    ),
    React.createElement('div', { style: { opacity: subFade, transform: 'translateY(' + subY + 'px)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 70, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', borderRadius: 100, padding: '12px 24px' } },
      React.createElement('span', { style: { fontSize: 20, color: '#a7f3d0' } }, 'ABLLS-R · VB-MAPP integrados')
    ),
    React.createElement('div', { style: { opacity: ctaFade, transform: 'scale(' + ctaScale + ')', background: 'linear-gradient(135deg, #10b981, #059669)', borderRadius: 16, padding: '20px 40px' } },
      React.createElement('span', { style: { fontSize: 22, fontWeight: 700, color: 'white' } }, 'app.passolab.guebly.com.br/registro')
    )
  );
}
module.exports = { Passolab };
