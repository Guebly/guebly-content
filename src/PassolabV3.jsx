const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function PassolabV3() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 150, 300, 450], [0.05, 0.14, 0.07, 0.11], { extrapolateRight: 'clamp' });

  const bullets = [
    { emoji: '📋', text: 'Protocolos ABLLS-R e VB-MAPP integrados', frame: 90 },
    { emoji: '📈', text: 'Curvas de aprendizagem automáticas', frame: 140 },
    { emoji: '📄', text: 'Relatório para família gerado em 1 clique', frame: 190 },
    { emoji: '🧠', text: 'Feito para ABA. Não adaptado.', frame: 240 },
  ];

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #060a0f 0%, #0a1018 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'flex-start', padding: '120px 60px 80px',
      fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '30%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 800, height: 800, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(59,130,246,' + glow + ') 0%, transparent 65%)',
    }}),

    frame < 90 && React.createElement('div', { style: {
      opacity: fade(0, 20), transform: 'translateY(' + up(0, 20) + 'px)',
      textAlign: 'center', marginTop: 180,
    }},
      React.createElement('div', { style: { fontSize: 52, color: '#93c5fd', fontWeight: 900, lineHeight: 1.1 } },
        '😴 O relatório foi gerado'),
      React.createElement('div', { style: { fontSize: 68, color: '#ffffff', fontWeight: 900, lineHeight: 1, marginTop: 16 } },
        'enquanto eu dormia.'),
      React.createElement('div', { style: { fontSize: 32, color: '#94a3b8', marginTop: 32 } },
        'Clínica ABA sem papel. Sem planilha.'),
    ),

    frame >= 70 && React.createElement('div', { style: {
      opacity: fade(70, 90), marginTop: 60, width: '100%',
    }},
      React.createElement('div', { style: { fontSize: 38, color: '#93c5fd', fontWeight: 800, marginBottom: 40, textAlign: 'center' } },
        'O Passolab faz tudo isso:'),
      bullets.map((b, i) => frame >= b.frame && React.createElement('div', {
        key: i,
        style: {
          opacity: fade(b.frame, b.frame + 20),
          transform: 'translateY(' + up(b.frame, b.frame + 20) + 'px)',
          display: 'flex', alignItems: 'center', gap: 24,
          marginBottom: 32, padding: '24px 32px',
          background: 'rgba(59,130,246,0.12)', borderRadius: 20,
          borderLeft: '4px solid #3b82f6',
        }
      },
        React.createElement('span', { style: { fontSize: 48 } }, b.emoji),
        React.createElement('span', { style: { fontSize: 32, color: '#fff', fontWeight: 700 } }, b.text),
      )),
    ),

    frame >= 310 && React.createElement('div', { style: {
      opacity: fade(310, 340), transform: 'translateY(' + up(310, 340) + 'px)',
      position: 'absolute', bottom: 100, width: '85%',
      background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
      borderRadius: 28, padding: '36px 44px', textAlign: 'center',
    }},
      React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } },
        '💬 Comenta ABA que eu te mando o teste grátis'),
      React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.8)', marginTop: 12 } },
        'app.passolab.guebly.com.br/registro'),
    ),
  );
}

module.exports = { PassolabV3 };
