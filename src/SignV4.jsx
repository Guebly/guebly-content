const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function SignV4() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accent = '#6366f1';

  const act = frame < 80 ? 1 : frame < 170 ? 2 : frame < 270 ? 3 : frame < 360 ? 4 : 5;

  const bigWord = (text, color, s, e) => frame >= s && frame < e && React.createElement('div', {
    style: { opacity: fade(s, s + 12), transform: 'translateY(' + up(s, s + 12) + 'px)', fontSize: 90, fontWeight: 900, color, textAlign: 'center', lineHeight: 1 }
  }, text);
  const sub = (text, color, s, e, size = 42) => frame >= s && frame < (e || 9999) && React.createElement('div', {
    style: { opacity: fade(s, s + 15), transform: 'translateY(' + up(s, s + 15, 30) + 'px)', fontSize: size, fontWeight: 700, color, textAlign: 'center', lineHeight: 1.2 }
  }, text);

  return React.createElement(AbsoluteFill, {
    style: {
      background: act <= 2 ? '#030210' : act === 3 ? '#05031a' : act === 4 ? '#060318' : '#020110',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 70px', gap: 24,
      fontFamily: 'Inter, system-ui, sans-serif',
    }
  },
    act === 1 && React.createElement(React.Fragment, null,
      sub('POV:', accent, 0, 80, 56),
      sub('mais um dia vendendo', '#fff', 18, 80, 48),
      bigWord('CONTRATOS', accent, 35, 80),
      sub('com assinatura ICP-Brasil', '#94a3b8', 55, 80, 36),
    ),
    act === 2 && React.createElement(React.Fragment, null,
      bigWord('CHEGAMOS', '#fff', 80, 170),
      sub('no escritório do cliente.', '#94a3b8', 94, 170, 40),
      frame >= 115 && sub('preciso assinar um contrato', '#fff', 115, 170, 44),
      frame >= 138 && sub('impresso. cartório. 3 dias.', '#fca5a5', 138, 170, 36),
    ),
    act === 3 && React.createElement(React.Fragment, null,
      sub('abre o celular.', '#94a3b8', 170, 270, 38),
      bigWord('MOSTRA', accent, 182, 270),
      sub('o Sign:', '#fff', 195, 270, 36),
      frame >= 210 && React.createElement('div', {
        style: { opacity: fade(210, 228), background: 'rgba(99,102,241,0.1)', border: '2px solid rgba(99,102,241,0.4)', borderRadius: 20, padding: '24px 40px', textAlign: 'left', width: '100%' }
      },
        React.createElement('div', { style: { fontSize: 30, color: '#a5b4fc', fontWeight: 700 } }, '🔗 link do documento gerado'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '📲 abre no celular do cliente'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '✍️  assina com certificado ICP'),
        React.createElement('div', { style: { fontSize: 30, color: '#6ee7b7', marginTop: 8 } }, '⏱️  2 minutos'),
      ),
    ),
    act === 4 && React.createElement(React.Fragment, null,
      sub('cliente:', '#94a3b8', 270, 360, 36),
      frame >= 282 && sub('sem reconhecimento de firma?', '#fff', 282, 360, 44),
      frame >= 305 && bigWord('ZERO.', '#6366f1', 305, 360),
      frame >= 320 && sub('validade jurídica completa.', '#6ee7b7', 320, 360, 36),
    ),
    act === 5 && React.createElement(React.Fragment, null,
      bigWord('ASSINOU.', '#fff', 360, 450),
      frame >= 378 && sub('sign.guebly.com.br', accent, 378, 450, 40),
      frame >= 395 && React.createElement('div', {
        style: { opacity: fade(395, 415), background: 'linear-gradient(135deg, #4338ca, #6366f1)', borderRadius: 24, padding: '28px 40px', textAlign: 'center', width: '100%', marginTop: 20 }
      },
        React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } }, '💬 Comenta SIGN'),
        React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.85)', marginTop: 8 } }, 'que eu mando o link grátis'),
      ),
    ),
  );
}

module.exports = { SignV4 };
