const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function PassolabV4() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accent = '#3b82f6';

  const act = frame < 80 ? 1 : frame < 170 ? 2 : frame < 270 ? 3 : frame < 360 ? 4 : 5;

  const bigWord = (text, color, s, e) => frame >= s && frame < e && React.createElement('div', {
    style: { opacity: fade(s, s + 12), transform: 'translateY(' + up(s, s + 12) + 'px)', fontSize: 90, fontWeight: 900, color, textAlign: 'center', lineHeight: 1 }
  }, text);
  const sub = (text, color, s, e, size = 42) => frame >= s && frame < (e || 9999) && React.createElement('div', {
    style: { opacity: fade(s, s + 15), transform: 'translateY(' + up(s, s + 15, 30) + 'px)', fontSize: size, fontWeight: 700, color, textAlign: 'center', lineHeight: 1.2 }
  }, text);

  return React.createElement(AbsoluteFill, {
    style: {
      background: act <= 2 ? '#010510' : act === 3 ? '#010618' : act === 4 ? '#020614' : '#010410',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 70px', gap: 24,
      fontFamily: 'Inter, system-ui, sans-serif',
    }
  },
    act === 1 && React.createElement(React.Fragment, null,
      sub('POV:', accent, 0, 80, 56),
      sub('mais um dia vendendo', '#fff', 18, 80, 48),
      bigWord('PASSOLAB', accent, 35, 80),
      sub('pra clínica ABA de SP', '#94a3b8', 55, 80, 36),
    ),
    act === 2 && React.createElement(React.Fragment, null,
      bigWord('CHEGAMOS.', '#fff', 80, 170),
      sub('terapeuta ainda no Excel.', '#94a3b8', 94, 170, 40),
      frame >= 115 && sub('relatório de evolução pra família', '#fff', 115, 170, 40),
      frame >= 138 && sub('2h de trabalho toda semana.', '#fca5a5', 138, 170, 36),
    ),
    act === 3 && React.createElement(React.Fragment, null,
      sub('abre o Passolab.', '#94a3b8', 170, 270, 38),
      bigWord('MOSTRA', accent, 182, 270),
      sub('o prontuário:', '#fff', 195, 270, 36),
      frame >= 210 && React.createElement('div', {
        style: { opacity: fade(210, 228), background: 'rgba(59,130,246,0.1)', border: '2px solid rgba(59,130,246,0.4)', borderRadius: 20, padding: '24px 40px', textAlign: 'left', width: '100%' }
      },
        React.createElement('div', { style: { fontSize: 30, color: '#93c5fd', fontWeight: 700 } }, '📋 protocolo ABLLS-R integrado'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '📈 curva de aprendizagem automática'),
        React.createElement('div', { style: { fontSize: 30, color: '#fff', marginTop: 8 } }, '📄 relatório gerado em 1 clique'),
        React.createElement('div', { style: { fontSize: 30, color: '#6ee7b7', marginTop: 8 } }, '⏱️  2h viram 2 minutos'),
      ),
    ),
    act === 4 && React.createElement(React.Fragment, null,
      sub('terapeuta:', '#94a3b8', 270, 360, 36),
      frame >= 282 && sub('gera o relatório automaticamente?', '#fff', 282, 360, 42),
      frame >= 305 && bigWord('SIM.', '#3b82f6', 305, 360),
      frame >= 320 && sub('a família recebe. você não perde tempo.', '#6ee7b7', 320, 360, 34),
    ),
    act === 5 && React.createElement(React.Fragment, null,
      bigWord('FECHOU.', '#fff', 360, 450),
      frame >= 378 && sub('app.passolab.guebly.com.br', accent, 378, 450, 32),
      frame >= 395 && React.createElement('div', {
        style: { opacity: fade(395, 415), background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', borderRadius: 24, padding: '28px 40px', textAlign: 'center', width: '100%', marginTop: 20 }
      },
        React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } }, '💬 Comenta PASSO'),
        React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.85)', marginTop: 8 } }, 'que eu mando o link grátis'),
      ),
    ),
  );
}

module.exports = { PassolabV4 };
