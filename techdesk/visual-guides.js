'use strict';
// Read-only, generic visual references. Not customer records; never executes a device action.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TechDeskGuides=api})(globalThis,function(){
 const guide={
  id:'windows-reset',categoryId:'windows-recovery',fallbackCategoryId:'windows',title:'Perform a Windows OS reset',subtitle:'Windows 10 / 11 · Phone-support visual walkthrough',keywords:'reset this pc winre recovery automatic repair shift restart reinstall boot factory reset',
  intro:'Use when a customer needs a Windows reset and remote access is unavailable. Confirm that a reset is appropriate before proceeding; less destructive recovery options may be preferable.',
  checklist:[
   'Customer is authorized to reset this device and consents to the selected option.',
   'Important files are backed up and backup accessibility confirmed; stop if important data cannot be recovered.',
   'BitLocker recovery key is available if encryption requires it; do not record the key here.',
   'Computer is connected to power; stable internet available if using cloud download.',
   'Customer understands apps and settings are removed, and Remove everything also deletes personal files.'
  ],
  methods:[
   {id:'shift',label:'Shift + Restart',detail:'Windows or the sign-in screen is accessible.',steps:[
    {title:'Open the recovery environment',screen:{theme:'desktop',title:'Power',items:[['Sleep',''],['Shut down',''],['Restart','Hold Shift while selecting Restart']],highlight:[2],hint:'Shift ⇧ + Restart'},say:'Open the power menu. Hold the Shift key down and choose Restart. Keep holding Shift until Windows begins restarting into recovery.',note:'Use the power menu on Start or the sign-in screen.'}
   ]},
   {id:'boot',label:'Interrupted startup',detail:'Windows cannot start normally; use only when necessary.',steps:[
    {title:'Interrupt startup twice',screen:{theme:'boot',title:'Windows startup',items:[['Startup 1','At the Windows or manufacturer logo, hold power until off.'],['Startup 2','Repeat once.'],['Startup 3','Allow the computer to start normally.']],highlight:[2]},say:'Turn the PC on. At the startup logo, hold the power button until it shuts down. Repeat one more time. On the third startup, let it continue.',note:'Never interrupt an update, reset, firmware update or recovery already in progress. If Automatic Repair does not appear, stop and use another supported method.'},
    {title:'Automatic Repair',screen:{title:'Automatic Repair',items:[['Restart',''],['Advanced options','Open Windows recovery tools']],highlight:[1]},say:'When Automatic Repair appears, select Advanced options.',note:'This is the Automatic Repair entry screen, not the Advanced options submenu inside Troubleshoot.'}
   ]},
   {id:'settings',label:'Windows Settings',detail:'Windows desktop is usable.',steps:[
    {title:'Advanced startup from Settings',screen:{theme:'desktop',title:'Recovery',items:[['Windows 11','Settings → System → Recovery'],['Windows 10','Settings → Update & Security → Recovery'],['Advanced startup','Restart now']],highlight:[2]},say:'Open Settings and find Recovery. Under Advanced startup, select Restart now, and confirm if prompted.',note:'Windows 10 and 11 place Recovery in different Settings sections.'}
   ]},
   {id:'oem',label:'Manufacturer recovery key',detail:'Model-specific recovery entry, if supported.',steps:[
    {title:'Identify the correct recovery method',screen:{theme:'boot',title:'Manufacturer startup',items:[['Identify manufacturer and exact model',''],['Consult official recovery instructions',''],['Enter Windows Recovery Environment','Only continue if the standard Windows recovery menu appears.']],highlight:[1]},say:'Tell me the manufacturer and exact model so I can confirm its official recovery instructions.',note:'There is no universal boot key. A boot menu or OEM factory recovery utility is not necessarily Windows RE. Do not select an OEM wipe or reset option without verifying what it does.'}
   ]}
  ],
  steps:[
   {title:'Choose an option',screen:{title:'Choose an option',items:[['Continue','Exit and continue to Windows'],['Use a device','Boot from a device'],['Troubleshoot','Reset your PC or see advanced options'],['Turn off your PC','']],highlight:[2]},say:'On the blue Choose an option screen, select Troubleshoot.',note:'If the screen looks different, ask the customer to read the choices before continuing.'},
   {title:'Troubleshoot',screen:{title:'Troubleshoot',items:[['Reset this PC','Reinstall Windows with an option to keep or remove personal files'],['Advanced options','Other recovery tools']],highlight:[0]},say:'Select Reset this PC. It is normally directly under Troubleshoot.',note:'Advanced options contains tools such as Startup Repair and System Restore. If Reset this PC is missing, do not substitute a destructive OEM recovery action.'},
   {title:'Choose what to keep',screen:{title:'Reset this PC',items:[['Keep my files','Keeps personal files; removes apps and settings'],['Remove everything','Removes personal files, apps and settings']],highlight:[]},choices:[{id:'keep',label:'Keep my files',note:'Back up first even when keeping files.'},{id:'remove',label:'Remove everything',note:'Destructive: obtain explicit consent to erase files.'}],say:'Read the two options to the customer. Select only the option they have authorized.',note:'Keeping files is not a substitute for a backup. Do not proceed if the choice or data consequences are unclear.'},
   {title:'Choose reinstall method',screen:{title:'How would you like to reinstall Windows?',items:[['Cloud download','Download fresh Windows files'],['Local reinstall','Use files already on this PC']],highlight:[]},choices:[{id:'cloud',label:'Cloud download',note:'Requires reliable internet.'},{id:'local',label:'Local reinstall',note:'May not be suitable when local recovery files are damaged.'}],say:'Choose Cloud download or Local reinstall according to connectivity and the recovery plan.',note:'Additional prompts can vary by Windows build, encryption and device configuration.'},
   {title:'Review and confirm',screen:{title:'Ready to reset this PC',items:[['Review selected options','Confirm what will be kept or erased.'],['Reset','Starts the actual reset on the customer device.'],['Cancel','Return if anything is unclear.']],highlight:[]},say:'Ask the customer to read the final summary. Confirm it matches the agreed plan. Only with consent and the safety checks complete should they select Reset on their own PC.',note:'If prompted about drives or cleaning data, verify the exact scope before proceeding. A BitLocker key or account prompt may appear. Stop if the summary differs from the agreed plan.',gate:true},
   {title:'Wait for Windows to finish',screen:{theme:'boot',title:'Resetting this PC',items:[['Working…','The screen may go blank and the PC may restart several times.']],highlight:[]},say:'Keep the PC plugged in and let Windows finish. Do not switch it off or manually restart it during the reset.',note:'After completion, follow the actual setup or sign-in prompts. Verify connectivity, files as applicable, and reinstall required apps.'}
  ],
  references:[{label:'Microsoft — Windows Recovery Environment',url:'https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment'},{label:'Microsoft — Reset your PC',url:'https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc'},{label:'Microsoft — Recovery options in Windows',url:'https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows'}]
 };
 const android={
  id:'android-safe-mode',categoryId:'android',fallbackCategoryId:'mobile',title:'Boot into Safe Mode — Android',subtitle:'Android · Persistent pop-ups, adware and unwanted apps',
  keywords:'safe mode android samsung galaxy google pixel popups pop-ups pop ups ads advertisements adware malware virus unwanted apps uninstall remove app overlay',
  intro:'When persistent ads or pop-ups prevent normal navigation, Safe Mode temporarily disables downloaded apps. This helps isolate the cause and lets the customer access Settings. Safe Mode itself does not erase files.',
  methodPrompt:'How can the customer access the power controls?',checklistLabel:'Before troubleshooting',gateReady:'Checks complete. Confirm the app and customer consent before uninstalling.',iconId:'android',
  checklist:['If you are speaking on the affected phone, arrange a callback or use a second device; restarting may disconnect the call.','Identify the phone make and model; confirm the customer can unlock it after reboot.','Confirm the customer agrees to remove the identified app and understands its local app data may be lost.'],
  methods:[
   {id:'power-menu',label:'Power menu',detail:'Use when the customer can reach the power menu despite the pop-ups.',steps:[
    {title:'Open the power menu',screen:{theme:'desktop',title:'Power controls',items:[['Samsung Galaxy','Side button + Volume Down, or Quick Settings power icon'],['Pixel 6 and newer','Power + Volume Up'],['Other devices','Press and hold Power if supported']],highlight:[0,1]},say:'Open the power menu. On recent Samsung phones, hold the Side and Volume Down buttons briefly; on recent Pixels, hold Power and Volume Up.',note:'The button combination varies by model. If the menu cannot be reached, use the powered-off method.'},
    {title:'Request Safe Mode',screen:{title:'Power menu',items:[['Power off','Touch and hold this on-screen option'],['Restart','On supported Pixels, touching and holding Restart also works'],['Safe mode / Reboot to safe mode','Tap the confirmation']],highlight:[0,2]},say:'Touch and hold Power off until the Safe Mode prompt appears, then confirm it.',note:'If no prompt appears, verify the manufacturer instructions or try the powered-off method.'}
   ]},
   {id:'powered-off',label:'Powered-off / buttons',detail:'Use if pop-ups make normal navigation difficult. Supported on Galaxy and Pixel models; other Android models may differ.',steps:[
    {title:'Power the phone off',screen:{theme:'boot',title:'Phone powered off',items:[['Power off','Shut the device down normally if possible'],['If unable to shut down','Check the exact model’s official restart instructions']],highlight:[0]},say:'Turn the phone completely off. Let me know when the screen goes black.',note:'Do not select Recovery, factory reset or wipe data. If normal shutdown is blocked, verify the manufacturer’s supported restart procedure.'},
    {title:'Hold Volume Down during startup',screen:{theme:'boot',title:'Manufacturer logo / startup animation',items:[['Power','Press to turn the phone on'],['Volume Down','Hold as the logo or startup animation appears'],['Release','Once the lock or home screen appears']],highlight:[1]},say:'Turn it on. As the logo or startup animation appears, hold Volume Down until the phone has finished starting.',note:'On Galaxy hold Volume Down when the Samsung logo appears; on Pixel hold it when the startup animation begins.'}
   ]}
  ],
  steps:[
   {title:'Confirm Safe Mode',screen:{theme:'desktop',title:'Android home or lock screen',items:[['Safe mode','Look for the label near the bottom of the display'],['Downloaded apps','May appear greyed out or unavailable'],['Airplane mode','Check if mobile service or Wi-Fi is unavailable']],highlight:[0]},say:'Please look at the bottom of the screen. Does it say Safe mode? Are the unwanted adverts still appearing?',note:'If Safe Mode is missing, retry the correct method. Pixel may enable airplane mode; turn it off if connectivity is needed. If pop-ups persist in Safe Mode, investigate browser notifications or other sources instead of assuming a downloaded app is responsible.'},
   {title:'Identify the offending app',screen:{theme:'desktop',title:'Settings → Apps',items:[['See all apps / App list','Review apps installed or updated around the time the problem started'],['Suspicious app','Check the name, install history and customer recognition'],['Uninstall','Only for a confirmed unwanted app']],highlight:[0,1]},say:'Open Settings, then Apps. Let us look for apps installed around when these pop-ups started.',note:'Check recent installations first. Do not remove unfamiliar system or work-managed apps merely because their names look unusual. If an app cannot be confidently identified, pause.'},
   {title:'Remove the suspected app',screen:{theme:'desktop',title:'App info',items:[['App name','Verify this matches the suspected unwanted app'],['Uninstall','Confirm the removal prompt only after consent']],highlight:[1]},say:'If we have identified the unwanted app, select it, tap Uninstall and confirm.',note:'Remove one suspected app at a time, with consent. If Uninstall is disabled, check whether the device is managed or the app has admin privileges; use the manufacturer guidance rather than changing unrelated security settings.',gate:true},
   {title:'Restart and retest',screen:{theme:'desktop',title:'Power menu',items:[['Restart','Return to normal mode'],['Check home screen and apps','Confirm the pop-ups have stopped'],['If ads return','Repeat isolation or investigate browser site notifications']],highlight:[0,1]},say:'Restart normally to exit Safe Mode. Once the phone is back on, check whether the pop-ups are gone.',note:'If the issue returns, repeat the process with the next suspected app or investigate browser notifications. Do not factory reset as a first step.'}
  ],
  references:[{label:'Samsung Canada — Galaxy Safe Mode',url:'https://www.samsung.com/ca/support/mobile-devices/safe-mode-on-your-galaxy-device/'},{label:'Google — Find problem apps using Safe Mode on Pixel',url:'https://support.google.com/pixelphone/answer/2852139'}]
 };
 const guides=[guide,android];
 function validate(g){
  if(!g.id||!g.categoryId||!g.title||!g.methods.length||!g.steps.length||!g.checklist.length)throw Error('Invalid guide');
  if(new Set(g.methods.map(m=>m.id)).size!==g.methods.length)throw Error('Duplicate entry method');
  for(const s of [...g.methods.flatMap(m=>m.steps),...g.steps]){
   if(!s.title||!s.say||!s.screen?.title||!s.screen.items.length||s.screen.highlight.some(i=>!Number.isInteger(i)||i<0||i>=s.screen.items.length))throw Error('Invalid guide step');
   if(s.choices&&new Set(s.choices.map(c=>c.id)).size!==s.choices.length)throw Error('Duplicate choice');
  }
  if(g.steps.filter(s=>s.gate).length!==1)throw Error('Expected confirmation gate');
  for(const r of g.references)if(!/^https:\/\/(?:support\.microsoft\.com|support\.google\.com|www\.samsung\.com)\//.test(r.url))throw Error('Invalid reference');
  return g;
 }
 guides.forEach(validate);
 function category(g,state){return state.categories.some(c=>c.id===g.categoryId)?g.categoryId:state.categories.some(c=>c.id===g.fallbackCategoryId)?g.fallbackCategoryId:''}
 function filter(state,categoryId,query,M){const q=query.trim().toLowerCase(),ids=categoryId?M.descendants(state,categoryId):null;return guides.filter(g=>{const id=category(g,state);return (!ids||ids.has(id))&&(!q||[g.title,g.subtitle,g.keywords,...M.categoryPath(state,id).map(c=>c.name)].join(' ').toLowerCase().includes(q))})}
 function steps(g,methodId){const m=g.methods.find(x=>x.id===methodId);if(!m)throw Error('Unknown entry method');return [...m.steps,...g.steps]}
 function session(g,methodId=g.methods[0].id){steps(g,methodId);return {methodId,index:0,checks:[],choices:{}}}
 function ready(g,s){return g.checklist.every((_,i)=>s.checks.includes(i))}
 function canAdvance(g,s){const path=steps(g,s.methodId),step=path[s.index];if(!step||s.index>=path.length-1)return false;if(step.choices&&!step.choices.some(c=>c.id===s.choices[s.index]))return false;if(step.gate&&!ready(g,s))return false;return true}
 function move(g,s,delta){return {...s,index:delta===1&&canAdvance(g,s)?s.index+1:delta===-1?Math.max(0,s.index-1):s.index}}
 return Object.freeze({guides,filter,category,steps,session,ready,canAdvance,move,validate});
});
