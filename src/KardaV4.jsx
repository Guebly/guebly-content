const { useCurrentFrame, interpolate, AbsoluteFill } = require('remotion');
const React = require('react');

function KardaV4() {
  const frame = useCurrentFrame();
  const fade = (s, e) => interpolate(frame, [s, e], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const up = (s, e, d = 50) => interpolate(frame, [s, e], [d, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accent = '#f97316';

  // 5 atos: 450 frames / 15s
  // Ato 1: 0-80  — POV carro
  // Ato 2: 80-170 — chega no cliente
  // Ato 3: 170-270 — mostra o app
  // Ato 4: 270-360 — reação do dono
  // Ato 5: 360-450 — FECHOU

  const act = frame < 80 ? 1 : frame < 170 ? 2 : frame < 270 ? 3 : frame < 360 ? 4 : 5;

  const bigWord = (text, color, s, e) => frame >= s && frame < e && React.createElement('div', {
    style: {
      opacity: fade(s, s + 12),
      transform: 'translateY(' + up(s, s + 12) + 'px)',
      fontSize: 90, fontWeight: 900, color, textAlign: 'center',
      lineHeight: 1, letterSpacing: -2,
    }
  }, text);

  const sub = (text, color, s, e, size = 42) => frame >= s && frame < (e || 9999) && React.createElement('div', {
    style: {
      opacity: fade(s, s + 15),
      transform: 'translateY(' + up(s, s + 15, 30) + 'px)',
      fontSize: size, fontWeight: 700, color, textAlign: 'center', lineHeight: 1.2,
    }
  }, text);

  return React.createElement(AbsoluteFill, {
    style: {
      background: act <= 2 ? '#0a0600' : act === 3 ? '#0f0a00' : act === 4 ? '#120800' : '#050300',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 70px', gap: 24,
      fontFamily: 'Inter, system-ui, sans-serif', transition: 'background 0.3s',
    }
  },
    // Ato 1 — POV
    act === 1 && React.createElement(React.Fragment, null,
      sub('POV:', accent, 0, 80, 56),
      sub('mais um dia vendendo', '#fff', 18, 80, 48),
      bigWord('CARDÁPIO', accent, 35, 80),
      sub('DIGITAL', '#fdba74', 48, 80, 52),
      sub('pra restaurante de SP', '#94a3b8', 60, 80, 36),
    ),

    // Ato 2 — chega no cliente
    act === 2 && React.createElement(React.Fragment, null,
      bigWord('CHEGAMOS', '#fff', 80, 170),
      sub('no primeiro cliente', '#94a3b8', 94, 170, 40),
      sub('do dia.', '#fdba74', 108, 170, 48),
      frame >= 130 && sub('🍕 Restaurante familiar.', '#fff', 130, 170, 38),
      frame >= 148 && sub('cardápio só no papel.', '#fca5a5', 148, 170, 36),
    ),

    // Ato 3 — demo
    act === 3 && React.createElement(React.Fragment, null,
      sub('abre o celular.', '#94a3b8', 170, 270, 38),
      bigWord('MOSTRA', accent, 182, 270),
      sub('o app:', '#fff', 195, 270, 36),
      frame >= 210 && React.createElement('div', {
        style: {
          opacity: fade(210, 228),
          background: 'rgba(249,115,22,0.1)', border: '2px solid rgba(249,115,22,0.4)',
          borderRadius: 20, padding: '24px 40px', textAlign: 'left', width: '100%',
        }
      },
        React.createElement('div', { style: { fontSize: 32, color: '#fdba74', fontWeight: 700 } }, '🍕 Margherita — R2'),
        React.createElement('div', { style: { fontSize: 28, color: '#fff', marginTop: 8 } }, '📸 com foto'),
        React.createElement('div', { style: { fontSize: 28, color: '#fff', marginTop: 8 } }, '🔗 link direto do cardápio'),
        React.createElement('div', { style: { fontSize: 28, color: '#6ee7b7', marginTop: 8 } }, '📲 cliente pede do celular'),
      ),
    ),

    // Ato 4 — reação
    act === 4 && React.createElement(React.Fragment, null,
      sub('dono do restaurante:', '#94a3b8', 270, 360, 36),
      frame >= 282 && sub('mas tem foto dos pratos?', '#fff', 282, 360, 44),
      frame >= 305 && bigWord('SIM.', '#f97316', 305, 360),
      frame >= 320 && sub('e o cliente já faz o pedido pelo link.', '#6ee7b7', 320, 360, 36),
    ),

    // Ato 5 — FECHOU
    act === 5 && React.createElement(React.Fragment, null,
      bigWord('FECHOU.', '#fff', 360, 450),
      frame >= 378 && sub('karda.guebly.com.br', accent, 378, 450, 40),
      frame >= 395 && React.createElement('div', {
        style: {
          opacity: fade(395, 415),
          background: 'linear-gradient(135deg, #c2410c, #f97316)',
          borderRadius: 24, padding: '28px 40px', textAlign: 'center', width: '100%',
          marginTop: 20,
        }
      },
        React.createElement('div', { style: { fontSize: 34, color: '#fff', fontWeight: 900 } }, '💬 Comenta CARDÁPIO'),
        React.createElement('div', { style: { fontSize: 26, color: 'rgba(255,255,255,0.85)', marginTop: 8 } }, 'que eu mando o link grátis'),
      ),
    ),
  );
}

module.exports = { KardaV4 };
