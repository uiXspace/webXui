import{r as u,j as o}from"./react-Aws0h8An.js";import{countMindMapNodes as f,MindMap as b}from"./mind-map-DH2EUiVP.js";import"./index-DcfiTB92.js";import"./registry-CMWZmR1O.js";function j(a){const t=[];let e;for(const p of a.split(/\r?\n/)){const l=p.replace(/\t/g,"  "),s=l.search(/\S/);if(s<0)continue;const[d,...m]=l.trim().replace(/^[-*]\s+/,"").split("|"),n={id:e?"":"0",label:d.trim()||"Node",notes:m.join("|").split(";").map(c=>c.trim()).filter(Boolean),children:[]};if(!e){e=n,t.push({indentation:s,node:n});continue}for(;t.length>1&&t[t.length-1].indentation>=s;)t.pop();const r=t[t.length-1].node;n.id=`${r.id}.${r.children.length}`,r.children.push(n),t.push({indentation:s,node:n})}return e??{id:"0",label:"Root"}}const M=`Xui System
  Tokens | core theme ; live sync
    Colors
      Primary | AA contrast
      Surfaces
    Radii | squircle
  Components
    Navigation | persistent
      Tabs
      Sidebar
    Mind Maps | standalone
      Auto Parser
      Custom Parser
      Vertical
      Horizontal
  Motion | 60fps
    Smooth Glide
    Origin-Aware`;function A({defaultOutline:a=M,outline:t,onOutlineChange:e,appearanceControls:p=!0,...l}){const s=u.useId(),[d,m]=u.useState(a),[n,r]=u.useState(0),c=t??d,h=j(c);function x(i){m(i),e==null||e(i)}return o.jsxs("div",{className:"mm-split",children:[o.jsxs("div",{className:"mm-editor",children:[o.jsx("label",{htmlFor:s,children:"Outline input"}),o.jsx("textarea",{id:s,className:"mm-textarea",spellCheck:!1,value:c,onChange:i=>x(i.target.value)}),o.jsxs("output",{className:"mm-status-pill",children:[f(h)," nodes"]}),o.jsx("button",{className:"btn btn-sm",type:"button",onClick:()=>{x(a),r(i=>i+1)},children:"Reset sample"})]}),o.jsx(b,{...l,appearanceControls:p,root:h},n)]})}export{A as AutoMindmap,j as parseMindMapOutline};
