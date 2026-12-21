'use strict';
// Distinct interactive OOBE training surface, reusing Nexus modal and native controls.
(function(){
 const M=globalThis.TechDeskOOBE,U=globalThis.NexusUI,I=globalThis.TechDeskIcons,doc=document,$=id=>doc.getElementById(id);
 const dialog=$('tech-oobe'),launch=$('tech-oobe-open'),screen=$('tech-oobe-screen'),scenario=$('tech-oobe-scenario'),back=$('tech-oobe-back'),steps=$('tech-oobe-steps'),path=$('tech-oobe-path');
 const e=(tag,text,cls)=>U.element(tag,text,cls,doc),b=(text,fn,label)=>U.button(text,fn,label,doc);
 let state=M.create(),referenceId='';
 const lookup=$('tech-oobe-lookup');
 for(const id of Object.keys(M.screens)){const o=e('option',M.lookupLabel(id));o.value=id;lookup.append(o)}
 for(const s of M.scenarios){const o=e('option',s.label);o.value=s.id;scenario.append(o)}
 function reset(id=scenario.value){state=M.create(id);scenario.value=id;referenceId='';lookup.value='';render()}
 function choose(key,value){state=M.pick(state,key,value);if(key==='network'){const action=screen.querySelector('[data-action=next]');if(action)action.textContent=value==='none'?'Practice troubleshooting':value==='ethernet'?'Next':'Connect'}}
 function go(id){const next=M.go(state,id);if(next!==state){state=next;render()}}
 function render(){
  const view=referenceId?{...state,screen:referenceId,scenario:referenceId==='network-help'?'network':'home',values:M.create(referenceId==='network-help'?'network':'home').values}:state,s=M.screens[view.screen];screen.replaceChildren();steps.replaceChildren();back.disabled=!!referenceId||!state.history.length;
  for(const [i,phase] of M.phases.entries()){const li=e('li',undefined,'oobe-phase');li.dataset.state=i===s.phase?'active':i<s.phase?'done':'pending';if(i===s.phase)li.setAttribute('aria-current','step');li.append(e('span',i<s.phase?'✓':String(i+1),'oobe-phase-marker'),e('span',phase));steps.append(li)}
  path.textContent=referenceId?'Screen lookup · practice progress unchanged':M.scenarios.find(x=>x.id===state.scenario).label+' · '+M.phases[s.phase];
  const header=e('div',undefined,'oobe-screen-head'),icon=e('div',undefined,'oobe-symbol');icon.append(I.create(doc,s.icon));const title=e('h3',s.title);title.tabIndex=-1;header.append(icon,title);screen.append(header,e('p',s.description,'oobe-description'));
  const controls=e('div',undefined,'oobe-control-area');screen.append(controls);
  for(const [label,value] of s.mockFields||[]){const group=e('div',undefined,'oobe-mock-field');group.append(e('span',label),e('div',value,'oobe-mock-value'));controls.append(group)}
  if(s.status)controls.append(e('p',s.status,'oobe-status'));
  for(const f of M.fields(view)){
   const group=e('fieldset',undefined,'oobe-choices');group.append(e('legend',f.label));
   if(s.list){const select=e('select',undefined,'oobe-listbox');select.size=Math.min(6,f.options.length);select.setAttribute('aria-label',f.label);for(const o of f.options){const item=e('option',o.label);item.value=o.id;select.append(item)}select.value=view.values[f.key];select.disabled=!!referenceId;select.onchange=()=>choose(f.key,select.value);group.append(select);controls.append(group);continue}
   for(const o of f.options){const label=e('label',undefined,'oobe-choice'),input=e('input');input.type='radio';input.name='oobe-'+f.key;input.value=o.id;input.checked=view.values[f.key]===o.id;input.disabled=!!referenceId;input.onchange=()=>{if(input.checked)choose(f.key,o.id)};const text=e('span');text.append(e('strong',o.label));if(o.note)text.append(e('small',o.note));label.append(input,text);group.append(label)}controls.append(group);
  }
  if(s.privacy){const choices=e('div',undefined,'oobe-privacy');for(const p of M.privacy){const label=e('label',undefined,'oobe-switch-row'),text=e('span');text.append(e('strong',p.label),e('small',p.note));const input=e('input');input.type='checkbox';input.checked=view.values[p.key]==='yes';input.disabled=!!referenceId;input.onchange=()=>choose(p.key,input.checked?'yes':'no');label.append(text,input);choices.append(label)}controls.append(choices)}
  if(s.summary&&!referenceId){const summary=e('dl',undefined,'oobe-summary');for(const [label,value] of M.summary(state)){summary.append(e('dt',label),e('dd',value))}screen.append(summary)}
  const actions=e('div',undefined,'oobe-actions');const ordered=s.actions.length>1&&view.screen!=='second-keyboard'?[...s.actions.slice(1),s.actions[0]]:s.actions;for(const a of ordered){const primary=view.screen==='second-keyboard'?a.id==='add':a===s.actions[0];const node=b(view.screen==='network'&&a.id==='next'&&view.values.network==='none'?'Practice troubleshooting':view.screen==='network'&&a.id==='next'&&view.values.network==='ethernet'?'Next':a.label,()=>go(a.id));node.className=primary?'oobe-primary':'oobe-secondary';node.disabled=!!referenceId;node.dataset.action=a.id;actions.append(node)}controls.append(actions);
  const ref=e('aside',undefined,'oobe-reference'),[source,url]=M.reference(view.screen),link=e('a',source+' ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';ref.append(e('strong','Real Windows reference'),link,e('small','Open the original guide and compare the customer’s screen. Actual wording, layout and order can vary.'));if(M.screenshot(view.screen)){const imageUrl=M.screenshot(view.screen),publisher=imageUrl.includes('microsoft.com')?'Microsoft':imageUrl.includes('futurecdn.net')?'Windows Central':'Tech Based';const shot=e('a','Open actual screen image ('+publisher+') ↗');shot.href=imageUrl;shot.target='_blank';shot.rel='noopener noreferrer';ref.insertBefore(shot,link)}screen.append(ref);
  if(s.tip){const tip=e('aside',undefined,'oobe-tip');tip.append(e('strong','Technician note'),e('p',s.tip));screen.append(tip)}
  screen.scrollTop=0;title.focus({preventScroll:true});
 }
 launch.onclick=()=>{state=M.create();referenceId='';lookup.value='';scenario.value=state.scenario;U.openDialog(dialog);render()};
 lookup.onchange=()=>{referenceId=lookup.value;render()};scenario.onchange=()=>reset(scenario.value);back.onclick=()=>{state=M.back(state);render()};
 $('tech-oobe-restart').onclick=()=>reset();$('tech-oobe-close').onclick=()=>U.closeDialog(dialog);
 dialog.addEventListener('close',()=>{state=M.create();screen.replaceChildren();steps.replaceChildren();launch.focus()});
 for(const [label,url] of M.refs){const link=e('a',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer';$('tech-oobe-refs').append(link)}
 launch.prepend(I.create(doc,'windows-accounts'));launch.disabled=false;
})();
