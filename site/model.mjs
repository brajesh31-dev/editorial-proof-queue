export const tasks=[
  {id:"brief",label:"Brief slip",needs:[]},
  {id:"art",label:"Illustration plate",needs:["brief"]},
  {id:"copy",label:"Caption proof",needs:["brief"]},
  {id:"layout",label:"Layout sheet",needs:["art","copy"]},
  {id:"proof",label:"Color proof",needs:["layout"]},
  {id:"plate",label:"Archive plate",needs:["proof"]}
];
export const stages=["Queued","Working","Review","Complete"];
const state=values=>Object.fromEntries(tasks.map((t,i)=>[t.id,values[i]]));
export const presets={
  fresh:state([0,0,0,0,0,0]),work:state([3,1,2,0,0,0]),
  review:state([3,3,3,2,0,0]),complete:state([3,3,3,3,3,3])
};
export function blockers(graph,id){
  const task=tasks.find(t=>t.id===id);
  return task?task.needs.filter(k=>graph[k]!==3):[];
}
export function valid(graph){
  return tasks.every(t=>Number.isInteger(graph[t.id])&&graph[t.id]>=0&&graph[t.id]<=3&&
    (graph[t.id]===0||blockers(graph,t.id).length===0));
}
export function transition(graph,id,delta){
  const t=tasks.find(t=>t.id===id);
  if(!t||![-1,1].includes(delta)||!valid(graph))return {ok:false,reason:"Invalid move"};
  const next=graph[id]+delta;
  if(next<0||next>3)return {ok:false,reason:"Stage boundary"};
  const candidate={...graph,[id]:next};
  const issues=tasks.filter(k=>candidate[k.id]>0&&blockers(candidate,k.id).length>0);
  if(issues.length)return {ok:false,reason:"Blocked: "+issues.map(k=>
    k.id+" needs "+blockers(candidate,k.id).join(", ")).join("; ")};
  return {ok:true,graph:candidate};
}
export function report(graph){
  return {counts:stages.map((_,i)=>tasks.filter(t=>graph[t.id]===i).length),
    blocked:tasks.filter(t=>graph[t.id]===0&&blockers(graph,t.id).length>0).map(t=>t.id)};
}
