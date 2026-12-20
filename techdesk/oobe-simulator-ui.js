'use strict';
// Distinct interactive OOBE training surface, reusing Nexus modal and native controls.
(function(){
 const M=globalThis.TechDeskOOBE,U=globalThis.NexusUI,I=globalThis.TechDeskIcons,doc=document,$=id=>doc.getElementById(id);
 const dialog=$('tech-oobe'),launch=$('tech-oobe-open'),screen=$('tech-oobe-screen'),scenario=$('tech-oobe-scenario'),back=$('tech-oobe-back'),steps=$('tech-oobe-steps'),path=$('tech-oobe-path');
 const e=(tag,text,cls)=>U.element(tag,text,cls,doc),b=(text,fn,label)=>U.button(text,fn,label,doc);
 let state=M.create();
 for(const s of M.scenarios){const o=e('option',s.label);o.value=s.id;scenario.append(o)}
 function reset(id=scenario.value){state=M.create(id);scenario.value=id;render()}
 function choose(key,value){state=M.pick(state,key,value)}
 function go(id){const next=M.go(state,id);if(next!==state){state=next;render()}}
 function render(){
  const s=M.screens[state.screen];screen.replaceChildren();steps.replaceChildren();back.disabled=!state.history.length;
  for(const [i,phase] of M.phases.entries()){const li=e('li',undefined,'oobe-phase');li.dataset.state=i===s.phase?'active':i<s.phase?'done':'pending';if(i===s.phase)li.setAttribute('aria-current','step');li.append(e('span',i<s.phase?'✓':String(i+1),'oobe-phase-marker'),e('span',phase));steps.append(li)}
  path.textContent=M.scenarios.find(x=>x.id===state.scenario).label+' · '+M.phases[s.phase];
  const header=e('div',undefined,'oobe-screen-head'),icon=e('div',undefined,'oobe-symbol');icon.append(I.create(doc,s.icon));const title=e('h3',s.title);title.tabIndex=-1;header.append(icon,title);screen.append(header,e('p',s.description,'oobe-description'));
  for(const f of M.fields(state)){
   const group=e('fieldset',undefined,'oobe-choices');group.append(e('legend',f.label));
   for(const o of f.options){const label=e('label',undefined,'oobe-choice'),input=e('input');input.type='radio';input.name='oobe-'+f.key;input.value=o.id;input.checked=state.values[f.key]===o.id;input.onchange=()=>{if(input.checked)choose(f.key,o.id)};const text=e('span');text.append(e('strong',o.label));if(o.note)text.append(e('small',o.note));label.append(input,text);group.append(label)}screen.append(group);
  }
  if(s.privacy){const choices=e('div',undefined,'oobe-privacy');for(const p of M.privacy){const label=e('label',undefined,'oobe-switch-row'),text=e('span');text.append(e('strong',p.label),e('small',p.note));const input=e('input');input.type='checkbox';input.checked=state.values[p.key]==='yes';input.onchange=()=>choose(p.key,input.checked?'yes':'no');label.append(text,input);choices.append(label)}screen.append(choices)}
  if(s.summary){const summary=e('dl',undefined,'oobe-summary');for(const [label,value] of M.summary(state)){summary.append(e('dt',label),e('dd',value))}screen.append(summary)}
  if(s.tip){const tip=e('aside',undefined,'oobe-tip');tip.append(e('strong','Technician note'),e('p',s.tip));screen.append(tip)}
  const actions=e('div',undefined,'oobe-actions');for(const [i,a] of s.actions.entries()){const node=b(a.label,()=>go(a.id));node.className=i===0?'oobe-primary':'oobe-secondary';node.dataset.action=a.id;actions.append(node)}screen.append(actions);screen.scrollTop=0;title.focus({preventScroll:true});
 }
 launch.onclick=()=>{state=M.create();scenario.value=state.scenario;U.openDialog(dialog);render()};
 scenario.onchange=()=>reset(scenario.value);back.onclick=()=>{state=M.back(state);render()};
 $('tech-oobe-restart').onclick=()=>reset();$('tech-oobe-close').onclick=()=>U.closeDialog(dialog);
 dialog.addEventListener('close',()=>{state=M.create();screen.replaceChildren();steps.replaceChildren();launch.focus()});
 for(const [label,url] of M.refs){const link=e('a',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer';$('tech-oobe-refs').append(link)}
 launch.prepend(I.create(doc,'windows-accounts'));launch.disabled=false;
})();
