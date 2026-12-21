import{r as f,j as e,c as K}from"./s2s-page-DX0Bg3dU.js";
import{S as Side}from"./OctaProfile-4b4a018d.js";
import{A as ArrowLeft,S as Steth,L as Bank}from"./cascade-data-aca8e1ef.js";
import{T as Shell}from"./lib-hzhiWj3Y.js";
const PAGES={
contents:{title:"What is in the dataset",eyebrow:"Dataset access · 01",lead:"The Hindi telehealth and banking scenarios, the six parts of every call and who plays which role."},
call:{title:"What each call contains",eyebrow:"Dataset access · 02",lead:"Everything one benchmark call writes: audio, transcripts, tool log, end-state check, stage scores and the final verdict."},
schema:{title:"Scenarios and databases",eyebrow:"Dataset access · 03",lead:"How scenarios are written, and the databases and rules every call runs against."}
};
const ORDER=["contents","call","schema"];
function Head({eyebrow,title,intro}){return e.jsxs("div",{className:"vb-head",children:[e.jsx("div",{className:"vb-eyebrow",children:eyebrow}),e.jsxs("div",{className:"vb-head-row",children:[e.jsx("h2",{children:title}),e.jsxs("span",{className:"vb-head-rule","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("img",{src:"/brand/bridge/section-glyph.svg",alt:""})]})]}),intro&&e.jsx("p",{className:"vb-intro",children:intro})]})}
function Body({d,id,sector,setSector}){
const meta=PAGES[id],blocks=(d[id]&&d[id][sector])||[];
const tables=blocks.filter(b=>b.type==="table");
const items=[["top",meta.title],...tables.map((t,i)=>["t"+i,"0"+(i+1)+" · "+t.title])];
const other=ORDER.filter(x=>x!==id);
let ti=-1;const nodes=[];let pending=[];
const flush=()=>{};
blocks.forEach((b,i)=>{
 if(b.type==="stats")nodes.push(e.jsx("div",{className:"da-stats",style:{marginTop:8},children:b.items.map(([v,l])=>e.jsxs("div",{children:[e.jsx("b",{children:v}),e.jsx("span",{children:l})]},l))},i));
 else if(b.type==="text")nodes.push(e.jsx("p",{className:"da-text dp-text",children:b.text},i));
 else{ti++;nodes.push(e.jsxs("section",{className:"st-ch",id:"t"+ti,children:[e.jsx(Head,{eyebrow:"0"+(ti+1)+" · "+meta.title,title:b.title}),e.jsx("div",{className:"s2s-lb-card da-panel dp-card",style:{padding:18},children:e.jsx("div",{className:"da-scroll",children:e.jsxs("table",{className:"cb-find-tbl",children:[e.jsx("thead",{children:e.jsx("tr",{children:b.cols.map(c=>e.jsx("th",{children:c},c))})}),e.jsx("tbody",{children:b.rows.map((r,j)=>e.jsx("tr",{children:r.map((c,k)=>e.jsx("td",{className:k===0?"da-first":"",children:c},k))},j))})]})})})]},i))}
});
return e.jsxs("div",{className:"story s2s-page vb-page rs-page dp-page",children:[
 e.jsx(Side,{items:items,logo:e.jsxs("a",{className:"side-logo",href:"/","aria-label":"Back to Bridge Voice",children:[e.jsx("img",{src:"/brand/humyn-labs-logo.png",alt:"Humyn Labs"}),e.jsx("span",{children:"VOICE BENCH"})]}),foot:e.jsx("div",{className:"side-foot",children:e.jsxs("div",{className:"s2s-side-links",children:[e.jsx("a",{href:"/#dataset",children:"← Dataset access"}),other.map(x=>e.jsxs("a",{href:"/dataset/"+x+"/?sector="+sector,children:[PAGES[x].title," →"]},x)),e.jsx("a",{href:"/research",children:"In-depth research →"})]})})}),
 e.jsxs("main",{className:"st-main",children:[
  e.jsxs("header",{className:"vb-mhero",id:"top",children:[e.jsxs("a",{className:"vb-back",href:"/#dataset",children:[e.jsx(ArrowLeft,{size:15,"aria-hidden":"true"})," BRIDGE VOICE · Dataset access"]}),e.jsx("h1",{children:meta.title}),e.jsx("p",{children:meta.lead}),
   e.jsx("div",{className:"cb-switch-bar",style:{marginTop:22},children:e.jsxs("div",{className:"cb-seg",role:"group","aria-label":"Sector",children:[e.jsxs("button",{type:"button","aria-pressed":sector==="telehealth",onClick:()=>setSector("telehealth"),children:[e.jsx(Steth,{size:15,"aria-hidden":"true"})," Telehealth"]}),e.jsxs("button",{type:"button","aria-pressed":sector==="banking",onClick:()=>setSector("banking"),children:[e.jsx(Bank,{size:15,"aria-hidden":"true"})," Banking"]})]})})]}),
  nodes
 ]})]})}
function App(){
 const id=(location.pathname.match(/\/dataset\/(contents|call|schema)/)||[])[1]||"contents";
 const[d,setD]=f.useState(null),[err,setErr]=f.useState(null);
 const[sector,setS]=f.useState(()=>new URLSearchParams(location.search).get("sector")==="banking"?"banking":"telehealth");
 const setSector=s=>{setS(s);try{const u=new URL(location.href);u.searchParams.set("sector",s);history.replaceState(null,"",u)}catch(_){}};
 f.useEffect(()=>{document.documentElement.dataset.theme="light";document.title=PAGES[id].title+" · Dataset access · BRIDGE VOICE · Humyn Labs";fetch("/data/cascade-unified.json?v=20261221j").then(x=>x.json()).then(x=>setD(x.dataset_access)).catch(x=>setErr(String(x)))},[]);
 return e.jsxs(Shell,{children:[
  e.jsx("header",{className:"top s2s-topbar",children:e.jsxs("div",{className:"wrap",children:[e.jsx("a",{href:"/","aria-label":"Bridge Voice home",children:e.jsx("img",{className:"logo",src:"/brand/humyn-labs-logo.png",alt:"Humyn Labs"})}),e.jsxs("div",{className:"s2s-top-links",children:[e.jsx("a",{className:"s2s-toplink",href:"/",children:"Overview"}),e.jsx("a",{className:"s2s-toplink",href:"/research",children:"Research"}),e.jsx("a",{className:"s2s-toplink",href:"/methodology",children:"Methodology"}),e.jsx("a",{className:"s2s-toplink",href:"/failure-examples.html",children:"Audio Catalog"})]})]})}),
  err&&e.jsxs("main",{className:"wrap loading",children:["Could not load dataset details: ",err]}),
  d&&e.jsx("div",{className:"page-in",children:e.jsx(Body,{d:d,id:id,sector:sector,setSector:setSector})}),
  e.jsx("footer",{children:e.jsx("div",{className:"wrap",children:"BRIDGE VOICE · Dataset access · Humyn Labs. Cascade-only voice agent benchmark across Telehealth and Banking."})})]})}
K(document.getElementById("root")).render(e.jsx(f.StrictMode,{children:e.jsx(App,{})}));
