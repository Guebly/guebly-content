const { registerRoot, Composition } = require('remotion');
const React = require('react');
const { Sign } = require('./Sign.jsx');
const { Converteza } = require('./Converteza.jsx');
const { Passolab } = require('./Passolab.jsx');
const { Karda } = require('./Karda.jsx');
function Root() {
  return React.createElement(React.Fragment, null,
    React.createElement(Composition, { id: 'Sign', component: Sign, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Converteza', component: Converteza, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Passolab', component: Passolab, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Karda', component: Karda, durationInFrames: 450, fps: 30, width: 1080, height: 1920 })
  );
}
registerRoot(Root);
