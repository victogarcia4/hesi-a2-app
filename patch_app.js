const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf-8');

// Colors
code = code.replace(/const C = \{[\s\S]*?\};\n/, `const C = {
  bg:        "#ffd500", // bold yellow
  surface:   "#ffffff",
  surface2:  "#f4f4f0",
  border:    "#000000",
  borderMd:  "#000000",
  text:      "#000000",
  textMd:    "#000000",
  textSm:    "#000000",
  textXs:    "#000000",
  blue:      "#0000ff", // electric blue
  blueLt:    "#9999ff",
  blueMd:    "#4d4dff",
  cyan:      "#00ffff",
  cyanLt:    "#ccffff",
  green:     "#00ff00", // neon green
  greenLt:   "#ccffcc",
  greenBd:   "#000000",
  red:       "#ff0000",
  redLt:     "#ffcccc",
  redBd:     "#000000",
  amber:     "#ff9900",
  amberLt:   "#ffdd99",
  purple:    "#ff00ff",
  purpleLt:  "#ffccff",
  purpleBd:  "#000000",
  teal:      "#00ffcc",
  tealLt:    "#99ffee",
};
`);

// TimerBar
code = code.replace(/<div style=\{\{ background: C\.surface2, border:`1px solid \$\{C\.border\}`([^}]+)\}\}>(?![\s\S]*?<div style=\{\{ background: C\.surface2, border:`1px solid \$\{C\.border\}`)/g, 
  '<div style={{ background: C.surface2, border:`3px solid #000`, padding:"10px 14px", marginBottom:14, boxShadow: "4px 4px 0px #000", transform: "rotate(-1deg)" }}>');

code = code.replace(/const timerBtn = \(bg, lt, bd\) => \(\{[\s\S]*?\}\);/,
`const timerBtn = (bg, lt, bd) => ({
  background: lt, border:\`3px solid #000\`, color: "#000",
  padding:"4px 12px", fontSize:11, fontWeight:900,
  cursor:"pointer", fontFamily:"inherit", textTransform:"uppercase"
});`);

// ChoiceBtn
code = code.replace(/const cfg = \{[\s\S]*?\}\[status\] \|\| \{ bg:C\.surface, bd:C\.borderMd, tx:C\.textMd, ic:"○" \};/,
`const cfg = {
    default:   { bg:C.surface,  bd:"#000", tx:"#000",  ic:"○" },
    selected:  { bg:C.cyanLt,   bd:"#000", tx:"#000",  ic:"◉" },
    correct:   { bg:C.greenLt,  bd:"#000", tx:"#000",  ic:"✓" },
    incorrect: { bg:C.redLt,    bd:"#000", tx:"#000",  ic:"✗" },
    disabled:  { bg:C.surface2, bd:"#000", tx:"#000",  ic:"○" },
  }[status] || { bg:C.surface, bd:"#000", tx:"#000", ic:"○" };`);

code = code.replace(/background:cfg\.bg, border:`1\.5px solid \$\{cfg\.bd\}`([^}]+)\}\}>/,
`background:cfg.bg, border:\`3px solid \${cfg.bd}\`, color:cfg.tx,
      padding:"11px 14px", marginBottom:12, textAlign:"left",
      cursor:locked?"default":"pointer", fontSize:14, fontFamily:"inherit",
      lineHeight:1.45, transform: "rotate(0.5deg)"
    }}>`);

// Calculator
code = code.replace(/border:`1\.5px solid \$\{C\.blue\}`([^}]+)boxShadow:"0 8px 32px rgba\(29,78,216,0\.18\)" \}\}>/,
  'border:`3px solid #000`,borderRadius:0,padding:14,boxShadow:"8px 8px 0px #000" }}>');
code = code.replace(/border:`1px solid \$\{C\.border\}`([^}]+)margin/,
  'border:`3px solid #000`,borderRadius:0,padding:"8px 12px",textAlign:"right",fontSize:18,fontWeight:900,color:"#000",minHeight:36,wordBreak:"break-all",margin');
code = code.replace(/border:`1px solid \$\{ops\.includes\(b\)\?C\.blueMd:b==="C"\?C\.red:C\.borderMd\}`([^}]+)\}\}>/g,
  'border:`3px solid #000`,borderRadius:0,padding:"9px 4px",cursor:"pointer",fontSize:14,fontWeight:900,fontFamily:"inherit"}}>{b}<<REPLACEME>>');

// ScoreSummary
code = code.replace(/border:`2px solid \$\{bdr\}`([^}]+)\}\}>/g,
  'border:`4px solid #000`,padding:28,textAlign:"center",marginBottom:20,boxShadow:"6px 6px 0px #000",transform:"rotate(1.5deg)" }}>');
code = code.replace(/border:`1\.5px solid \$\{ok\?C\.green:C\.red\}`([^}]+)\}\}>/g,
  'border:`3px solid #000`,padding:14,boxShadow:"4px 4px 0px #000",marginBottom:10 }}>');
code = code.replace(/border:"none",borderRadius:10,([^}]+)\}\}>/g,
  'border:"3px solid #000",padding:13,boxShadow:"4px 4px 0px #000",cursor:"pointer",fontSize:14,fontWeight:900,fontFamily:"inherit",textTransform:"uppercase" }}>');

// QuizEngine
code = code.replace(/border:`1\.5px solid \$\{C\.border\}`([^}]+)boxShadow:"0 1px 4px rgba\(0,0,0,0\.06\)" \}\}>/g,
  'border:`3px solid #000`,padding:18,marginBottom:14,boxShadow:"6px 6px 0px #000",transform:"rotate(-0.5deg)" }}>');
code = code.replace(/border:`1px solid \$\{C\.green\}`([^}]+)\}\}>/g,
  'border:`3px solid #000`,padding:12,marginTop:6,marginBottom:12,color:"#000",fontSize:13,boxShadow:"4px 4px 0px #000",fontWeight:900 }}>');

// RCSection
code = code.replace(/border:`1\.5px solid \$\{C\.purpleBd\}`([^}]+)boxShadow:"0 2px 8px rgba\(109,40,217,0\.08\)" \}\}>/g,
  'border:`4px solid #000`,padding:22,marginBottom:16,boxShadow:"8px 8px 0px #000" }}>');

// Badge
code = code.replace(/function Badge\(\{ bg, tx, label \}\) \{\s*return <span style=\{\{([^}]+)\}\}>\{label\}<\/span>;\s*\}/,
  'function Badge({ bg, tx, label }) { return <span style={{ background:bg,color:"#000",padding:"4px 12px",border:`3px solid #000`,fontWeight:900,fontSize:11,boxShadow:"2px 2px 0px #000" }}>{label}</span>; }');

// App style block
code = code.replace(/<style>\{`[\s\S]*?`\}<\/style>/,
  `<style>{\`
        @import url('https://fonts.googleapis.com/css2?family=Lexend+Mega:wght@400;700;900&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        body { font-family: 'Lexend Mega', sans-serif; background: \${C.bg}; color: \${C.text}; }
        ::-webkit-scrollbar { width: 12px; border-left: 3px solid #000; }
        ::-webkit-scrollbar-track { background: #fff; }
        ::-webkit-scrollbar-thumb { background: #000; border: 2px solid #fff; }
        button {
          font-family: 'Lexend Mega', sans-serif !important;
          transition: transform 0.1s ease, box-shadow 0.1s ease !important;
          box-shadow: 4px 4px 0px #000;
        }
        button:active {
          transform: translate(4px, 4px) !important;
          box-shadow: 0px 0px 0px #000 !important;
        }
      \`}</style>`);

// App container
code = code.replace(/fontFamily:"Georgia, 'Times New Roman', serif"/, 'fontFamily:"\'Lexend Mega\', sans-serif"');

// Header
code = code.replace(/borderBottom:`1px solid \$\{C\.border\}`([^}]+)boxShadow:"0 1px 8px rgba\(0,0,0,0\.06\)" \}\}>/,
  'borderBottom:`4px solid #000`,boxShadow:"0 4px 0px #000",transform:"rotate(0deg)" }}>');

// Mode toggle
code = code.replace(/border:`1px solid \$\{C\.border\}`([^}]+)overflow:"hidden" \}\}>/,
  'border:`3px solid #000`,boxShadow:"4px 4px 0px #000" }}>');

// Tabs
code = code.replace(/borderBottom:tab===t\.id\?`2\.5px solid \$\{C\.blue\}`:`2\.5px solid transparent`/g,
  'border:`3px solid #000`,boxShadow:tab===t.id?"inset 4px 4px 0px #000":"4px 4px 0px #000",marginRight:8,background:tab===t.id?C.blueLt:C.surface');

// Floating calc
code = code.replace(/border:`1\.5px solid \$\{C\.blue\}`([^}]+)borderRadius:"50%"([^}]+)boxShadow:"0 4px 16px rgba\(29,78,216,0\.2\)"/g,
  'border:`3px solid #000`,borderRadius:"0",boxShadow:"4px 4px 0px #000"');

// Minor fixes
code = code.replace(/<<REPLACEME>>/g, '');

fs.writeFileSync('src/App.jsx', code);
