'use strict';
// Reusable device detail cards; no personal storage, no remote requests.
(function(root){root.TechDeskDeviceUI=Object.freeze({connect});
 function connect(panel,{ui:U,model:M,onSelect,document:doc=document}){
  const e=(tag,text,cls)=>U.element(tag,text,cls,doc),b=(text,fn)=>U.button(text,fn,undefined,doc);
  function render(path,query,selectedId){
   const selected=M.find(selectedId),matches=M.filter(path,query);panel.replaceChildren();panel.hidden=!selected&&!matches.length;if(panel.hidden)return;
   if(!selected){panel.append(e('h4','Printer models'));const row=e('div',undefined,'codex-resource-links');for(const device of matches){const button=b(device.name,()=>onSelect(device.id));button.title=device.family;row.append(button)}panel.append(row);return}
   const head=e('div',undefined,'device-head');head.append(e('h3',selected.name),b('Back to manufacturer',()=>onSelect(null)));panel.append(head,e('p',selected.family+' · '+selected.type,'codex-meta'));
   const info=e('p',selected.features.join(' · '),'device-features');panel.append(info);
   const figures=e('div',undefined,'device-diagrams');for(const diagram of selected.diagrams){const figure=e('figure'),img=e('img');img.src=diagram.src;img.alt=diagram.alt;img.loading='lazy';figure.append(img,e('figcaption',diagram.caption));figures.append(figure)}panel.append(figures);
   for(const topic of selected.topics){const block=e('section',undefined,'device-topic');block.append(e('h4',topic.title));if(topic.warning)block.append(e('p',topic.warning,'device-warning'));const steps=e(topic.ordered===false?'ul':'ol');for(const step of topic.steps)steps.append(e('li',step));block.append(steps);if(topic.notes.length){const details=e('details'),notes=e('ul');details.append(e('summary','Troubleshooting notes'));for(const note of topic.notes)notes.append(e('li',note));details.append(notes);block.append(details)}panel.append(block)}
   const links=e('div',undefined,'codex-resource-links');for(const item of selected.links){const a=e('a',item.label);a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}panel.append(e('h4','Official resources'),links,e('p','Official documentation checked '+selected.verified+' · Not personally tested on hardware.','codex-meta'));
  }
  return Object.freeze({render});
 }
})(globalThis);
