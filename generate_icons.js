const { createElement } = require('react');
const icons = require('react-icons/si');
const list = ['SiReact', 'SiNextdotjs', 'SiAstro', 'SiRust', 'SiTauri', 'SiCloudflare', 'SiVite', 'SiVercel', 'SiElectron', 'SiTypescript', 'SiTailwindcss', 'SiFlutter'];
const fs = require('fs');
let out = '';
list.forEach(i => {
  const comp = icons[i];
  if(comp) {
    const el = comp({});
    const paths = Array.isArray(el.props.children) ? el.props.children : [el.props.children];
    const result = paths.map(c => {
      if(!c) return '';
      if(c.type === 'path') {
        let r = '<path d="' + c.props.d + '"';
        if(c.props.fill) r += ' fill="' + c.props.fill + '"';
        return r + '></path>';
      } else if (c.type === 'circle') {
        return '<circle cx="' + c.props.cx + '" cy="' + c.props.cy + '" r="' + c.props.r + '" />';
      } else if (c.type === 'ellipse') {
         // handle electron ellipse if needed, though most Si icons are just paths
         return '<ellipse cx="' + c.props.cx + '" cy="' + c.props.cy + '" rx="' + c.props.rx + '" ry="' + c.props.ry + '" transform="' + (c.props.transform || '') + '" />';
      }
      return '';
    }).join('');
    out += i + '|||' + result + '\n';
  }
});
fs.writeFileSync('svgs.txt', out);
