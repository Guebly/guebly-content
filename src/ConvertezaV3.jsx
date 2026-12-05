const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function ConvertezaV3() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const glow = interpolate(frame, [0, 150, 300, 450], [0.05, 0.14, 0.07, 0.11], { extrapolateRight: 'clamp' });

  const bullets = [
    { emoji: '🔔', text: 'Avisa quando retomar lead parado', frame: 90 },
    { emoji: '📊', text: 'Funil de vendas sem planilha', frame: 140 },
    { emoji: '⚡', text: 'Time em produção em 10 minutos', frame: 190 },
    { emoji: '💰', text: 'Nunca mais perde negócio por esquecimento', frame: 240 },
  ];

  return React.createElement(AbsoluteFill, {
    style: {
      background: 'linear-gradient(180deg, #060a12 0%, #0a1020 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'flex-start', padding: '120px 60px 80px',
      fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: '30%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 800, height: 800, borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(16,185,129,' + glow + ') 0%, transparent 65%)',
    }}),

    frame < 90 && React.createElement('div', { style: {
      opacity: fade(0, 20), transform: 'translateY(' + up(0, 20) + 'px)',
      textAlign: 'center', marginTop: 180,
    }},
      React.createElement('div', { style: { fontSize: 52, color: '#6ee7b7', fontWeight: 900, lineHeight: 1.1 } },
        '😴 O Converteza fechou'),
      React.createElement('div', { style: { fontSize: 68, color: '#ffffff', fontWeight: 900, lineHeight: 1, marginTop: 16 } },
        'enquanto eu dormia.'),
      React.createElement('div', { style: { fontSize: 32, color: '#94a3b8', marginTop: 32 } },
        'Sem planilha. Sem pós-it. Sem esquecer.'),
    ),

    frame >= 70 && React.createElement('div', { style: {
      opacity: fade(70, 90), marginTop: 60, width: '100%',
    }},
      React.createElement('div', { style: { fontSize: 38, color: '#6ee7b7', fontWeight: 800, marginBottom: 40, textAlign: 'center' } },
        'O Converteza faz tudo isso:'),
      bullets.map((b, i) => frame >= b.frame && React.createElement('div', {
        key: i,
        style: {
          opacity: fade(b.frame, b.frame + 20),
          transform: 'translateY(' + up(b.frame, b.frame + 20) + 'px)',
          display: 'flex', alignItems: 'center', gap: 24,
          marginBottom: 32, padding: '24px 32px',
          background: 'rgba(16,185,129,0.12)', borderRadius: 20,
          borderLeft: '4px solid #10b981',
        }
      },
        React.createElement('span', { style: { fontSize: 48 } }, b.emoji),
        React.createElement('span', { style: { fontSize: 34, color: '#fff', fontWeight: 700 } }, b.text),
      )),
    ),

    frame >= 310 && React.createElement('div', { style: {
      opacity: fade(310, 340), transform: 'translateY(' + up(310, 340) + 'px)',
      position: 'absolute', bottom: 100, width: '85%',
      background: 'linear-gradient(135deg, #059669, #10b981)',
      borderRadius: 28, padding: '36px 44px', textAlign: 'center',
    }},
      React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } },
        '💬 Comenta CRM que eu te mando o acesso grátis'),
      React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.8)', marginTop: 12 } },
        'converteza.guebly.com.br'),
    ),
  );
}

module.exports = { ConvertezaV3 };
