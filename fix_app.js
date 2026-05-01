const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf-8');

code = code.replace(/padding:13,background:C\.blue,color:"#fff",border:"3px solid #000",padding:13,/g, 'padding:13,background:C.blue,color:"#000",border:"3px solid #000",');
code = code.replace(/padding:13,marginTop:8,background:C\.blue,color:"#fff",border:"3px solid #000",padding:13,/g, 'padding:13,marginTop:8,background:C.blue,color:"#000",border:"3px solid #000",');
code = code.replace(/padding:13,background:C\.purple,color:"#fff",border:"3px solid #000",padding:13,/g, 'padding:13,background:C.purple,color:"#000",border:"3px solid #000",');
code = code.replace(/padding:13,marginTop:8,background:C\.purple,color:"#fff",border:"3px solid #000",padding:13,/g, 'padding:13,marginTop:8,background:C.purple,color:"#000",border:"3px solid #000",');
code = code.replace(/border:"none",background:"transparent",/g, '');
code = code.replace(/color:tab===t\.id\?C\.blue:C\.textSm,/g, 'color:tab===t.id?"#000":"#000",');
code = code.replace(/border:`3px solid #000`,boxShadow:tab===t\.id\?"inset 4px 4px 0px #000":"4px 4px 0px #000",marginRight:8,background:tab===t\.id\?C\.blueLt:C\.surface,/g, 'border:`3px solid #000`,boxShadow:tab===t.id?"inset 4px 4px 0px #000":"4px 4px 0px #000",marginRight:8,background:tab===t.id?C.amberLt:C.surface,');

// Ensure color of the active mode toggle text is readable
code = code.replace(/color:mode===m\.k\?"#fff":\(m\.k===mode\?"#fff":C\.textSm\)/g, 'color:"#000"');

// Fix ChoiceBtn styling for neobrutalism
code = code.replace(/background:cfg\.bg, border:`3px solid \$\{cfg\.bd\}`/g, 'background:cfg.bg, border:`3px solid #000`');

// Fix border issues in Color tokens
code = code.replace(/border:    text:      "#000000",/, 'border:    "#000000",\n  text:      "#000000",');

fs.writeFileSync('src/App.jsx', code);
