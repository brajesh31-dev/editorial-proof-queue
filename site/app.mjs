import {tasks,stages,presets,blockers,transition,report} from "./model.mjs";
const $=id=>document.getElementById(id);
let graph=presets.fresh,history=[];
function element(tag,text,cls){
  const e=document.createElement(tag);if(text!==undefined)e.textContent=text;
  if(cls)e.className=cls;return e;
}
function render(){
  const r=report(graph),selected=$("task").value;
  $("board").replaceChildren();
  for(const [i,stage] of stages.entries()){
    const section=element("section",undefined,"lane");
    section.dataset.stage=i;section.append(element("h2",stage+" / "+r.counts[i]));
    for(const t of tasks.filter(t=>graph[t.id]===i)){
      const slip=element("article",undefined,"slip");
      slip.dataset.task=t.id;slip.dataset.selected=String(t.id===selected);
      const b=blockers(graph,t.id);
      slip.append(element("small",t.id.toUpperCase()),element("h3",t.label),
        element("p",t.needs.length?"Needs: "+t.needs.join(", "):"No prerequisites"));
      slip.append(element("p",b.length?"Waiting for "+b.join(", "):"Prerequisites ready",
        b.length?"blocked":"ready"));
      const pick=element("button","Select "+t.id,"pick");
      pick.addEventListener("click",()=>{$("task").value=t.id;sync()});
      slip.append(pick);section.append(slip);
    }
    $("board").append(section);
  }
  $("receipt").textContent=r.counts[3]+" complete / "+tasks.length+" tasks; "+r.blocked.length+" blocked";
  $("blocked").textContent=r.blocked.join(", ")||"None";
  $("selected").textContent=selected+" / "+stages[graph[selected]];
  $("undo").disabled=!history.length;
}
function sync(){$("status").textContent="Ready to choose a move";render()}
$("task").addEventListener("change",sync);
function step(delta){
  const result=transition(graph,$("task").value,delta);
  if(!result.ok){$("status").textContent=result.reason;return}
  history.push(graph);if(history.length>36)history.shift();graph=result.graph;
  $("status").textContent="Move applied";render();
}
$("advance").addEventListener("click",()=>step(1));
$("rewind").addEventListener("click",()=>step(-1));
$("undo").addEventListener("click",()=>{if(history.length){graph=history.pop();sync()}});
$("reset").addEventListener("click",()=>{history=[];graph=presets.fresh;$("task").value="brief";sync()});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))graph=presets[study];
sync();
