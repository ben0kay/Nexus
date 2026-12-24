'use strict';
// Editable, generic customer response templates. No network or customer records.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TechDeskResponses=api})(globalThis,function(){
 const KEY='nexus-techdesk-responses-v1',defaultGroups=['Greetings','Troubleshooting','Permissions','Customer actions','Waiting','Escalations','Closing'];
 const continuation={id:"continuation-greeting",category:'Greetings',title:"Continuation greeting (L2 handover)",message:"Hello! My name is Ben, and I'm one of the Senior Tech Specialists. I'll be continuing to assist you from where my colleague left off. Thank you for your continued patience. I'm going to take a moment to review the notes and troubleshooting steps completed so far. If anything has changed in the meantime, please feel free to let me know here in the chat.",favorite:false};
 const seeds=[
 ['greeting','Greetings','Initial greeting',"Hello! My name is Ben, and I'm one of the Senior Tech Specialists. Thank you for your patience. I'm going to take a moment to review the notes on your service ticket and will be right with you. In the meantime, please feel free to share any additional information here in the chat.",true],
 [continuation.id,continuation.category,continuation.title,continuation.message,continuation.favorite],
 ['closing','Closing','Closing message',"It was a pleasure assisting you today! If there is nothing else I can help you with, you may close this chat window to end my remote connection to your computer. You may receive a brief survey by email regarding your service experience, and your feedback is always appreciated. Thank you for choosing Staples. Enjoy the rest of your day, stay safe, and take care!",true],
 ['investigating','Troubleshooting','Investigating an issue',"I'm currently investigating the issue and checking a few settings on your computer. Thank you for your patience while I work through this."],
 ['permission','Permissions','Requesting permission',"With your permission, I'd like to make a few changes to your computer's settings to help resolve this issue. Please let me know if you're comfortable with me proceeding."],
 ['restart','Customer actions','Restart required',"A restart is required to continue troubleshooting. Please save any open documents or unsaved work before we proceed. Our remote connection may temporarily disconnect during the restart."],
 ['private-step','Customer actions','Customer action required',"For your privacy and security, I'll need you to complete this step yourself. Please let me know once you're ready for me to continue."],
 ['waiting','Waiting','Extended troubleshooting',"This issue is taking a little longer than anticipated. I'm continuing to investigate and appreciate your patience while I work towards a resolution."],
 ['testing','Troubleshooting','Testing the solution',"I've made some adjustments that should help resolve the issue. I'm now going to perform a few tests to confirm everything is working correctly."],
 ['resolution','Closing','Confirming resolution',"Everything appears to be working correctly now. Would you mind testing it on your end to confirm that you're happy with the results?"],
 ['additional','Closing','Additional assistance',"Is there anything else I can assist you with today before we conclude our session?"],
 ['unresponsive','Waiting','Customer unresponsive',"I'm just checking to see if you're still available. Please let me know when you're ready to continue our session."],
 ['escalation','Escalations','Escalation required',"Further investigation is required to properly address this issue. I'll document the troubleshooting steps we've completed so far to help ensure a smooth continuation of your service."]
 ];
 function str(x,max,label,trim=true){if(typeof x!=='string'||!x.trim()||x.length>max)throw Error('Invalid '+label);return trim?x.trim():x}
 function record(x){if(!x||typeof x.favorite!=='boolean')throw Error('Invalid response');const id=str(x.id,100,'ID');if(!/^[a-z0-9-]+$/.test(id))throw Error('Invalid response ID');const category=str(x.category,80,'category');if(category.startsWith('@'))throw Error('Invalid category');return {id,category,title:str(x.title,160,'title'),message:str(x.message,12000,'message',false),favorite:x.favorite}}
 function validate(s){if(!s||![1,2].includes(s.version)||!Array.isArray(s.records)||s.records.length>1000||!Array.isArray(s.recent)||s.recent.length>30)throw Error('Invalid response library or version');const records=s.records.map(record),ids=new Set(records.map(x=>x.id));if(ids.size!==records.length||new Set(s.recent).size!==s.recent.length||s.recent.some(x=>!ids.has(x)))throw Error('Duplicate or unknown response ID');// Read-time v1 migration: insert only the new template, preserving every existing record and choice.
 if(s.version===1&&!ids.has(continuation.id)&&records.length<1000){const i=records.findIndex(x=>x.id==='greeting');records.splice(i<0?records.length:i+1,0,record(continuation))}
 return {version:2,records,recent:[...s.recent]}}
 function initial(){return validate({version:2,records:seeds.map(([id,category,title,message,favorite=false])=>({id,category,title,message,favorite})),recent:[]})}
 function groups(s){return [...new Set([...defaultGroups,...s.records.map(x=>x.category)])]}
 function upsert(s,x){const r=record(x),exists=s.records.some(y=>y.id===r.id);return validate({...s,records:exists?s.records.map(y=>y.id===r.id?r:y):[...s.records,r]})}
 function remove(s,id){return validate({...s,records:s.records.filter(x=>x.id!==id),recent:s.recent.filter(x=>x!==id)})}
 function move(s,id,delta){const rows=[...s.records],i=rows.findIndex(x=>x.id===id),j=i+delta;if(i>=0&&Number.isInteger(delta)&&j>=0&&j<rows.length)[rows[i],rows[j]]=[rows[j],rows[i]];return validate({...s,records:rows})}
 function copied(s,id){return validate({...s,recent:[id,...s.recent.filter(x=>x!==id)].slice(0,30)})}
 function filter(s,{group='',query=''}={}){const q=query.trim().toLowerCase(),rows=group==='@recent'?s.recent.map(id=>s.records.find(x=>x.id===id)):s.records;return rows.filter(x=>(!group||group==='@recent'||group==='@favorites'&&x.favorite||x.category===group)&&(!q||[x.title,x.category,x.message].join(' ').toLowerCase().includes(q)))}
 function open(storage){let raw=storage.getItem(KEY),state=raw===null?initial():validate(JSON.parse(raw));return Object.freeze({get state(){return validate(state)},save(next){const valid=validate(next);if(storage.getItem(KEY)!==raw)throw Error('Responses changed in another tab. Reload before saving.');const encoded=JSON.stringify(valid);storage.setItem(KEY,encoded);raw=encoded;state=valid;return validate(state)},export(){return JSON.stringify(validate(state),null,2)}})}
 return Object.freeze({KEY,initial,validate,groups,upsert,remove,move,copied,filter,open});
});
