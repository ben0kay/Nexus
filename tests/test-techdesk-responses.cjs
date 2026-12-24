'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),M=require('../techdesk/response-model.js');
let s=M.initial();assert.equal(s.records.length,14);assert.deepEqual(s.records.slice(0,4).map(x=>x.id),['greeting','high-demand-greeting','continuation-greeting','closing']);assert.equal(M.filter(s,{group:'@favorites'}).length,2);assert.equal(M.filter(s,{query:'remote connection'}).length,2);
const item={id:'test',title:'Personal',category:'Custom',message:'  Exact message\n',favorite:false};
s=M.upsert(s,item);assert(M.groups(s).includes('Custom'));assert.equal(M.filter(s,{group:'Custom'})[0].message,item.message);s=M.upsert(s,{...item,favorite:true});assert(M.filter(s,{group:'@favorites'}).some(x=>x.id===item.id));
s=M.move(s,item.id,-1);assert.equal(s.records.at(-2).id,item.id);s=M.copied(s,item.id);s=M.copied(s,'greeting');s=M.copied(s,item.id);assert.deepEqual(M.filter(s,{group:'@recent'}).map(x=>x.id),['test','greeting']);assert.equal(M.remove(s,item.id).recent.includes(item.id),false);assert.throws(()=>M.upsert(s,{...item,category:'@recent'}));assert.throws(()=>M.upsert(s,{...item,message:''}));
const data=new Map([['nexus-techdesk-v1','unchanged'],['nexus-techdesk-commands-v1','unchanged']]),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
const a=M.open(storage),b=M.open(storage);a.save(s);assert.deepEqual(M.open(storage).state,s);assert.deepEqual(M.validate(JSON.parse(a.export())),s);assert.throws(()=>b.save(M.initial()),/another tab/);assert.equal(data.get('nexus-techdesk-v1'),'unchanged');assert.equal(data.get('nexus-techdesk-commands-v1'),'unchanged');data.set(M.KEY,'{"version":99}');assert.throws(()=>M.open(storage));assert.equal(data.get(M.KEY),'{"version":99}');
// A legacy saved library gains only the two introduced greetings, with custom records/order/recent intact.
const old={version:1,records:[{...s.records.find(x=>x.id==='greeting'),message:'My custom greeting',favorite:false},{...item}],recent:['test']};
const raw=JSON.stringify(old);data.set(M.KEY,raw);const migrated=M.open(storage);assert.equal(data.get(M.KEY),raw);
assert.deepEqual(migrated.state.records.map(x=>x.id),['greeting','high-demand-greeting','continuation-greeting','test']);
assert.deepEqual(migrated.state.records.filter(x=>!['continuation-greeting','high-demand-greeting'].includes(x.id)),old.records);assert.deepEqual(migrated.state.recent,old.recent);
assert(M.filter(migrated.state,{group:'Greetings',query:'handover'}).some(x=>x.id==='continuation-greeting'));
const edited=M.upsert(migrated.state,{...migrated.state.records[2],message:'My own handover'});migrated.save(edited);assert.equal(M.open(storage).state.records[2].message,'My own handover');
migrated.save(M.remove(migrated.state,'continuation-greeting'));assert(!M.open(storage).state.records.some(x=>x.id==='continuation-greeting'));
assert.deepEqual(M.validate({...old,records:[...old.records,{...edited.records[2]}]}).records.map(x=>x.id),['greeting','high-demand-greeting','test','continuation-greeting']);
// V2 upgrades must not recreate a handover that was deliberately deleted.
const v2={version:2,records:old.records,recent:old.recent};data.set(M.KEY,JSON.stringify(v2));const v3=M.open(storage);
assert.deepEqual(v3.state.records.map(x=>x.id),['greeting','high-demand-greeting','test']);assert.equal(v3.state.version,3);
assert.deepEqual(v3.state.records.filter(x=>x.id!=='high-demand-greeting'),v2.records);
assert.deepEqual(v3.state.recent,v2.recent);assert.equal(JSON.parse(data.get(M.KEY)).version,2);
assert(M.filter(v3.state,{group:'Greetings',query:'high demand'}).some(x=>x.id==='high-demand-greeting'));
v3.save(M.remove(v3.state,'high-demand-greeting'));assert.deepEqual(M.open(storage).state.records,v2.records);
const html=fs.readFileSync(path.join(__dirname,'../techdesk/index.html'),'utf8'),ui=fs.readFileSync(path.join(__dirname,'../techdesk/codex-ui.js'),'utf8');
assert(html.includes('id="response-layout"'));assert(html.indexOf('response-model.js?v=3')<html.indexOf('response-ui.js?v=2'));assert(html.indexOf('response-ui.js?v=2')<html.indexOf('codex-ui.js?v=11'));assert(ui.indexOf("make({id:'@responses'")<ui.indexOf("make({id:'@commands'"));assert.equal((html.match(/id="codex-new"/g)||[]).length,1);
console.log('TechDesk responses, search, editing, ordering, recent/favourite filters, backup, isolated storage and script order verified');
