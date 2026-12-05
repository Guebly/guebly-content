const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function ConvertezaV4() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accent = '#10b981';

  const act = frame < 80 ? 1 : frame < 170 ? 2 : frame < 270 ? 3 : frame < 360 ? 4 : 5;

  const bigWord = (text, color, s, e) => frame >= s && frame < e && React.createElement('div', {
    style: { opacity: fade(s, s + 12), transform: 'translateY(' + up(s, s + 12) + 'px)', fontSize: 90, fontWeight: 900, color, textAlign: 'center', lineHeight: 1 }
  }, text);
  const sub = (text, color, s, e, size = 42) => frame >= s && frame < (e || 9999) && React.createElement('div', {
    style: { opacity: fade(s, s + 15), transform: 'translateY(' + up(s, s + 15, 30) + 'px)', fontSize: size, fontWeight: 700, color, textAlign: 'center', lineHeight: 1.2 }
  }, text);

  return React.createElement(AbsoluteFill, {
    style: {
      background: act <= 2 ? '#010a05' : act === 3 ? '#010f07' : act === 4 ? '#020d06' : '#010805',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 70px', gap: 24,
      fontFamily: 'Inter, system-ui, sans-serif',
    }
  },
    act === 1 && React.createElement(React.Fragment, null,
      sub('POV:', accent, 0, 80, 56),
      sub('mais um dia de', '#fff', 18, 80, 48),
      bigWord('VENDAS.', accent, 35, 80),
      sub('o Converteza avisou: lead parado.', '#94a3b8', 55, 80, 34),
    ),
    act === 2 && React.createElement(React.Fragment, null,
      bigWord('LIGAMOS.', '#fff', 80, 170),
      sub('3 semanas sem falar com esse cara.', '#94a3b8', 94, 170, 38),
      frame >= 120 && sub('o Converteza lembrou.', '#6ee7b7', 120, 170, 44),
      frame >= 142 && sub('você não precisou.', '#fff', 142, 170, 40),
    ),
    act === 3 && React.createElement(React.Fragment, null,
      sub('abre o Converteza.', '#94a3b8', 170, 270, 38),
      bigWord('MOSTRA', accent, 182, 270),
      sub('o funil:', '#fff', 195, 270, 36),
      frame >= 210 && React.createElement('div', {
        style: { opacity: fade(210, 228), background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.4)', borderRadius: 20, padding: '24px 40px', textAlign: 'left', width: '100%' }
      },
        React.createElement('div', { style: { fontSize: 30, color: '#6ee7b7', fontWeight: 700 } }, '🟡 Lead parado: 21 dias'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '🔔 alerta automático ativado'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '📞 você retoma na hora certa'),
        React.createElement('div', { style: { fontSize: 30, color: '#10b981', marginTop: 8 } }, '✅ sem planilha. sem pós-it.'),
      ),
    ),
    act === 4 && React.createElement(React.Fragment, null,
      sub('o lead:', '#94a3b8', 270, 360, 36),
      frame >= 282 && sub('nossa, que timing certeiro', '#fff', 282, 360, 44),
      frame >= 305 && bigWord('EXATO.', '#10b981', 305, 360),
      frame >= 320 && sub('o sistema trabalhou. você colheu.', '#6ee7b7', 320, 360, 36),
    ),
    act === 5 && React.createElement(React.Fragment, null,
      bigWord('FECHOU.', '#fff', 360, 450),
      frame >= 378 && sub('converteza.guebly.com.br', accent, 378, 450, 36),
      frame >= 395 && React.createElement('div', {
        style: { opacity: fade(395, 415), background: 'linear-gradient(135deg, #065f46, #10b981)', borderRadius: 24, padding: '28px 40px', textAlign: 'center', width: '100%', marginTop: 20 }
      },
        React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } }, '💬 Comenta CRM'),
        React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.85)', marginTop: 8 } }, 'que eu mando o link grátis'),
      ),
    ),
  );
}

module.exports = { ConvertezaV4 };
