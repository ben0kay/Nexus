'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),D=require('../techdesk/device-models.js'),M=require('../techdesk/codex-model.js');
const state=M.initial(),record=D.find('hp-deskjet-4152e');
assert(D.validate());assert.equal(record.manufacturerId,'hp');assert.deepEqual(D.forManufacturer('hp'),[record]);assert.equal(D.forManufacturer('canon').length,0);
assert.deepEqual(D.filter(M.categoryPath(state,'hp')),[record]);assert.deepEqual(D.filter(M.categoryPath(state,'printers')),[record]);assert.equal(D.filter(M.categoryPath(state,'canon')).length,0);assert.deepEqual(D.filter([],'4152e'),[record]);assert.equal(D.filter([],'no matches').length,0);assert.equal(D.filter([]).length,0);
assert(record.topics[0].steps.some(s=>s.includes('5 seconds')&&s.includes('Cancel')&&s.includes('Wireless')));assert(record.topics[0].steps.some(s=>s.includes('2 hours')));assert(record.links.every(l=>new URL(l.url).protocol==='https:'));for(const d of record.diagrams){const svg=fs.readFileSync(path.join(__dirname,'../techdesk',d.src),'utf8');assert(svg.startsWith('<svg'));assert(svg.includes('<title'));assert(svg.includes('<desc'))}
assert(!state.categories.some(c=>c.id===record.id),'device records must not consume category slots');
const html=fs.readFileSync(path.join(__dirname,'../techdesk/index.html'),'utf8'),ui=fs.readFileSync(path.join(__dirname,'../techdesk/codex-ui.js'),'utf8');
assert(html.indexOf('device-models.js?v=1')<html.indexOf('device-model-ui.js?v=1'));assert(html.indexOf('device-model-ui.js?v=1')<html.indexOf('codex-ui.js?v=11'));assert(html.includes('id="codex-device-models"'));assert(ui.includes('D.forManufacturer(c.id)'));assert(ui.includes('selectDevice(device.id)'));
console.log('TechDesk device directory, manufacturer nesting, exact-model search, Wi-Fi instructions, local diagrams and startup order verified');
