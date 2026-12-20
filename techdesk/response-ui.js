'use strict';
// Customer response cards use the existing TechDesk workspace and shared controls.
(function(root){root.TechDeskResponseUI=Object.freeze({connect});
 function connect(panel,{ui:U,icons:I,document:doc=document,window:win=window}){
  const M=root.TechDeskResponses,$=id=>doc.getElementById(id),e=(tag,text,cls)=>U.element(tag,text,cls,doc),b=(text,fn,label)=>U.button(text,fn,label,doc);
  const list=$('response-list'),tree=$('response-tree'),search=$('response-query'),editor=$('response-editor'),f=editor.elements,status=$('response-message'),categories=$('response-categories'),importer=$('response-import');
  let store,state=M.initial(),group='',editing=null,dirty=false;
  const uid=()=> 'response-'+(root.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  function message(text,error=false){status.textContent=text;status.dataset.error=String(error)}
  try{store=M.open(win.localStorage);state=store.state}catch(err){message('Personal responses unavailable: '+err.message+'. Starter templates are still available.',true)}
  function save(next){if(!store){message('Response storage unavailable. Existing data was not overwritten.',true);return false}try{state=store.save(next);return true}catch(err){message('Not saved: '+err.message,true);return false}}
  function canLeave(){if(dirty&&!win.confirm('Discard unsaved response changes?'))return false;dirty=false;editing=null;editor.hidden=true;return true}
  function select(id){if(!canLeave())return;group=id;search.value='';render();[...tree.querySelectorAll('button')].find(x=>x.dataset.group===id)?.focus({preventScroll:true})}
  function render(){
   if(group&&!['@favorites','@recent'].includes(group)&&!M.groups(state).includes(group))group='';
   tree.replaceChildren();for(const row of [{id:'',name:'All responses',icon:''},{id:'@favorites',name:'Favourites',icon:'command-favorite'},{id:'@recent',name:'Recently used',icon:'response-recent'},...M.groups(state).map(name=>({id:name,name,icon:'@responses'}))]){
    const node=b(row.name,()=>select(row.id));node.className='codex-category-button';node.dataset.group=row.id;node.setAttribute('aria-pressed',String(group===row.id));node.replaceChildren(I.create(doc,row.icon),e('span',row.name,'codex-category-label'));tree.append(node)
   }
   const q=search.value,items=M.filter(state,{group:q.trim()?'':group,query:q});
   $('response-heading').textContent=(q.trim()?'Search results':group==='@favorites'?'Favourites':group==='@recent'?'Recently used':group||'All responses')+' · '+items.length;
   list.replaceChildren();if(!items.length){list.append(e('p','No matching responses. Try another category or create a response.'));return}
   for(const item of items){
    const card=e('article',undefined,'command-card response-card'),head=e('div',undefined,'command-card-head'),name=e('h4',item.title);
    const pin=b(item.favorite?'★':'☆',()=>{if(save(M.upsert(state,{...item,favorite:!item.favorite}))){render();[...list.querySelectorAll('button')].find(n=>n.dataset.pin===item.id)?.focus({preventScroll:true})}},'Toggle favourite: '+item.title);pin.dataset.pin=item.id;pin.setAttribute('aria-pressed',String(item.favorite));head.append(name,pin);
    const copy=b('Copy',async()=>{try{await win.navigator.clipboard.writeText(item.message)}catch{message('Clipboard unavailable. Select and copy the message manually.',true);return}const saved=store?save(M.copied(state,item.id)):false;if(group==='@recent'&&saved){render();const next=[...list.querySelectorAll('button')].find(n=>n.dataset.copy===item.id);next?.focus({preventScroll:true});if(next)next.textContent='✓ Copied';win.setTimeout(()=>{if(next)next.textContent='Copy'},1500)}else{copy.textContent='✓ Copied';win.setTimeout(()=>{copy.textContent='Copy'},1500)}if(saved||!store)message('Copied: '+item.title);else message('Copied, but recent history could not be saved.',true)},'Copy '+item.title);copy.dataset.copy=item.id;copy.className='response-copy';head.append(copy);card.append(head,e('small',item.category,'response-category'),e('p',item.message,'response-text'));
    card.addEventListener('click',ev=>{if(!ev.target.closest('button')&&!win.getSelection()?.toString())copy.click()});
    const actions=e('div',undefined,'command-card-actions'),index=state.records.findIndex(x=>x.id===item.id);
    for(const [label,delta] of [['↑',-1],['↓',1]]){const move=b(label,()=>{if(save(M.move(state,item.id,delta)))render()},(delta<0?'Move up: ':'Move down: ')+item.title);move.title=(delta<0?'Move earlier in All responses':'Move later in All responses');move.disabled=index+delta<0||index+delta>=state.records.length;actions.append(move)}
    actions.append(b('Edit',()=>startEditor(item)),b('Duplicate',()=>startEditor({...item,title:item.title.slice(0,153)+' (copy)'},true)),b('Delete',()=>{if(win.confirm('Delete this response?')&&(editing!==item.id||canLeave())&&save(M.remove(state,item.id))){render();message('Response deleted.')}}));card.append(actions);list.append(card)
   }
  }
  function startEditor(item=null,duplicate=false){if(!canLeave())return;editing=duplicate||!item?uid():item.id;editor.reset();categories.replaceChildren();for(const name of M.groups(state)){const o=e('option');o.value=name;categories.append(o)}f.category.value=item?.category??(M.groups(state).includes(group)?group:'Greetings');f.title.value=item?.title??'';f.message.value=item?.message??'';f.favorite.checked=!duplicate&&!!item?.favorite;$('response-editor-heading').textContent=duplicate?'Duplicate response':item?'Edit response':'New response';editor.hidden=false;dirty=false;editor.scrollIntoView({block:'start'});f.title.focus({preventScroll:true})}
  editor.addEventListener('input',()=>dirty=true);editor.addEventListener('change',()=>dirty=true);
  editor.addEventListener('submit',ev=>{ev.preventDefault();if(!editing)return;try{const item={id:editing,title:f.title.value,category:f.category.value,message:f.message.value,favorite:f.favorite.checked};if(save(M.upsert(state,item))){dirty=false;editing=null;editor.hidden=true;group='';search.value='';render();message('Response saved in this browser.')}}catch(err){message(err.message,true)}});
  $('response-cancel').onclick=()=>{if(canLeave())render()};search.addEventListener('input',render);
  importer.addEventListener('change',async()=>{const file=importer.files[0];importer.value='';if(!file)return;try{if(file.size>16*1024*1024)throw Error('Backup is too large');const next=M.validate(JSON.parse(await file.text()));if(!win.confirm('Replace all saved responses with this backup?')||!canLeave())return;if(save(next)){group='';search.value='';render();message('Response backup restored.')}}catch(err){message('Import failed: '+err.message,true)}});
  win.addEventListener('storage',ev=>{if(ev.key===M.KEY)message('Responses changed in another tab. Reload before saving.',true)});win.addEventListener('beforeunload',ev=>{if(dirty){ev.preventDefault();ev.returnValue=''}});
  return Object.freeze({show(){panel.hidden=false;render()},hide(){if(!canLeave())return false;panel.hidden=true;return true},newResponse(){startEditor()},export(){if(!store)throw Error('Response storage unavailable');return store.export()}});
 }
})(globalThis);
