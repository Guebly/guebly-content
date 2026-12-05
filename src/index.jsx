const { registerRoot, Composition } = require('remotion');
const React = require('react');
const { Sign } = require('./Sign.jsx');
const { Converteza } = require('./Converteza.jsx');
const { Passolab } = require('./Passolab.jsx');
const { Karda } = require('./Karda.jsx');
const { SignV2 } = require('./SignV2.jsx');
const { ConvertezaV2 } = require('./ConvertezaV2.jsx');
const { PassolabV2 } = require('./PassolabV2.jsx');
const { KardaV2 } = require('./KardaV2.jsx');
const { SignV3 } = require('./SignV3.jsx');
const { ConvertezaV3 } = require('./ConvertezaV3.jsx');
const { PassolabV3 } = require('./PassolabV3.jsx');
const { KardaV3 } = require('./KardaV3.jsx');
function Root() {
  return React.createElement(React.Fragment, null,
    React.createElement(Composition, { id: 'Sign', component: Sign, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Converteza', component: Converteza, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Passolab', component: Passolab, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'Karda', component: Karda, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'SignV2', component: SignV2, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'ConvertezaV2', component: ConvertezaV2, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'PassolabV2', component: PassolabV2, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'KardaV2', component: KardaV2, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'SignV3', component: SignV3, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'ConvertezaV3', component: ConvertezaV3, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'PassolabV3', component: PassolabV3, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
    React.createElement(Composition, { id: 'KardaV3', component: KardaV3, durationInFrames: 450, fps: 30, width: 1080, height: 1920 }),
  );
}
registerRoot(Root);
