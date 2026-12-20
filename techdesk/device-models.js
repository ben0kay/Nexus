'use strict';
// Public device reference data, separate from personal Codex categories and articles.
// Add a device record here; the existing manufacturer tree and detail renderer discover it.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TechDeskDeviceModels=api})(globalThis,function(){
 const records=[{
  id:'hp-deskjet-4152e',manufacturerId:'hp',name:'HP DeskJet 4152e',family:'DeskJet 4100e series',type:'Inkjet all-in-one',aliases:['4152e','26Q91A','DeskJet 4100e'],
  verified:'2026-12-20',features:['Print, scan and copy','Automatic document feeder','USB and Wi-Fi','Icon LCD / physical buttons'],
  diagrams:[
   {src:'devices/hp-deskjet-4152e-printer.svg',alt:'Simplified DeskJet 4152e printer showing document feeder, rear paper input, scanner lid, top control panel, cartridge door and output tray.',caption:'Printer overview · schematic, not to scale'},
   {src:'devices/hp-deskjet-4152e-panel.svg',alt:'Control panel from left to right: Cancel, Resume, Information, Wireless, LCD, Ink alert, Colour copy, Black copy, Power. Cancel and Wireless are highlighted.',caption:'Control panel · highlighted buttons restore wireless setup'}
  ],
  topics:[{
   id:'wifi-setup',title:'Wi-Fi setup mode',warning:'Restoring wireless settings removes the existing network connection. Confirm with the customer before proceeding, particularly if the printer is currently connected.',
   steps:['Power on the printer. Tap the X (Cancel) button once to prepare it.','Press and hold the Wi-Fi (Wireless) and X (Cancel) buttons together for about 5 seconds, until the Power light flashes. Release both buttons.','Allow up to a minute for the Wireless light to blink blue continuously. This is the setup-ready state.','Within 2 hours, open the HP app (formerly HP Smart), choose to add or set up a printer, and follow the prompts to connect to the customer’s Wi-Fi. Have the customer enter their own network password.','Confirm the Wireless light is steady blue. Print a test page to verify the connection.'],
   notes:['The older 4100e user guide describes a 3-second hold; HP’s newer restore instructions specify approximately 5 seconds. Use the Power light flash as the cue to release.','If discovery fails, bring the computer or phone closer to the printer, enable Wi-Fi on the setup device, and check Bluetooth / required permissions on mobile. Restart the setup app after the printer enters setup mode.','Keep the printer and setup device on the intended network; avoid guest isolation. Never ask a customer to post their Wi-Fi password in chat.']
  },{
   id:'panel-status',ordered:false,title:'Wireless light & buttons',steps:['Steady blue: printer is connected to Wi-Fi.','Blinking blue: setup or disconnected wireless state; confirm the setup-mode reset sequence if necessary.','Wireless light off: wireless is disabled; briefly press Wireless to turn it on.','Information (i): print a summary of the current printer settings and status.'],notes:[]
  }],
  links:[
   {type:'drivers',label:'HP software & drivers (Canada)',url:'https://support.hp.com/ca-en/drivers/hp-deskjet-4100e-all-in-one-series/model/2100187856?sku=26Q91A'},
   {type:'manuals',label:'Model setup & user guides',url:'https://support.hp.com/ca-en/product/setup-user-guides/model/2100187856'},
   {type:'setup',label:'HP Wi-Fi setup mode guide',url:'https://support.hp.com/sg-en/document/ish_3967769-3956733-16'},
   {type:'reference',label:'4100e reference guide (PDF)',url:'https://h10032.www1.hp.com/ctg/Manual/c07058887.pdf'},
   {type:'manual',label:'4100e user manual (PDF)',url:'https://h10032.www1.hp.com/ctg/Manual/c07043347.pdf'},
   {type:'specifications',label:'4152e specifications',url:'https://support.hp.com/ca-en/product/product-specs/model/2100187856'}
  ]
 }];
 const byId=new Map(records.map(r=>[r.id,r]));
 const order=(a,b)=>a.name.localeCompare(b.name,'en',{numeric:true,sensitivity:'base'});
 function forManufacturer(id){return records.filter(r=>r.manufacturerId===id).sort(order)}
 function find(id){return byId.get(id)??null}
 function filter(path,query=''){const q=query.trim().toLowerCase(),ids=new Set(path.map(c=>c.id));return records.filter(r=>(ids.has(r.manufacturerId)||ids.has('printers')&&path.at(-1)?.id==='printers'||!path.length&&q)&&(!q||[r.name,r.family,...r.aliases,...r.topics.map(t=>t.title)].join(' ').toLowerCase().includes(q))).sort(order)}
 function validate(){if(byId.size!==records.length)throw Error('Duplicate device IDs');for(const r of records){if(!r.id||!r.manufacturerId||!r.name||!r.topics.length||!r.diagrams.length||r.links.some(l=>!/^https:\/\//.test(l.url)))throw Error('Invalid device: '+r.id)}return true}validate();
 return Object.freeze({records,find,filter,forManufacturer,validate});
});
