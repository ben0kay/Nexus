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
 },
 {
  "id": "canon-pixma-g7020",
  "manufacturerId": "canon",
  "name": "Canon PIXMA G7020",
  "family": "PIXMA MegaTank G7000 series",
  "type": "Ink tank all-in-one",
  "aliases": [
    "G7020",
    "G7000 series",
    "MegaTank",
    "IPv4",
    "IP address",
    "AirPrint",
    "communication error",
    "6 GHz"
  ],
  "verified": "2026-12-23",
  "features": [
    "Print, scan, copy and fax",
    "Automatic document feeder",
    "2.4 GHz Wi-Fi (802.11 b/g/n)",
    "Ethernet, USB and AirPrint",
    "Two-line LCD"
  ],
  "diagrams": [
    {
      "src": "devices/canon-pixma-g7020-lan.svg",
      "alt": "Illustrative LAN report showing the highlighted IPv4 IP Address field.",
      "caption": "LAN report · illustrative example"
    }
  ],
  "topics": [
    {
      "id": "lan-details",
      "title": "Find IPv4 address — Print LAN details",
      "warning": "The report may contain network identifiers or a Wireless Direct password. Keep it private.",
      "steps": [
        "Turn on the printer and load three sheets of Letter or A4 paper.",
        "Press Setup. Use the left/right arrows to select Device settings, then press OK.",
        "Select LAN settings and press OK.",
        "Select Print LAN details and press OK. The network report prints.",
        "Under the active Wireless LAN / Infrastructure section, find the IPv4 IP Address field: 3-1-12 (reported on a G7020 printout) or 3-2-12 (Canon’s published G7000-series manual). Follow the label, not just the number.",
        "For Ethernet, use Wired LAN IP Address (4-4 in the manual). Do not use the Wireless Direct address for ordinary router-based printing."
      ],
      "notes": [
        "Check Connection is Active and SSID matches the intended network. Signal Strength, Subnet Mask and Default Gateway help with diagnosis.",
        "If the address is missing, 0.0.0.0 or self-assigned (169.254.x.x), investigate the network connection and DHCP before adding the printer.",
        "No need to unlock the printer web administration interface to print this report."
      ]
    },
    {
      "id": "mac-communication",
      "title": "Mac sees printer but cannot communicate — AirPrint / IP",
      "steps": [
        "Check whether another device on the same network can print. Restart the affected Mac and printer; reboot the router only with customer consent and warn that remote support may disconnect.",
        "Obtain the current IPv4 address using Print LAN details. Enter it in Safari, or open Finder → Go → Utilities → Terminal and run ping -c 4 followed by the actual IP address.",
        "If the printer responds or its web login page loads, basic IP connectivity is present. A locked web interface does not prevent AirPrint; a failed ping alone does not prove the printer is offline.",
        "Open System Settings → Printers & Scanners → Add Printer, Scanner or Fax. Select the printer and AirPrint. If discovery works but adding fails, select the IP (globe) tab, enter the actual IP, choose AirPrint if offered and leave Queue blank.",
        "Print a test page. If the IP connection fails only on the newer Mac, temporarily test on the same 2.4 GHz network as the printer and check guest/client isolation, different subnets or a VPN."
      ],
      "notes": [
        "The G7020 connects to 2.4 GHz only. Macs on 5 or 6 GHz can still print if the router bridges bands and allows local traffic.",
        "If IP works but AirPrint fails, test TCP port 631 in Terminal with nc -vz followed by the actual IP and 631. Discovery can work even when the print service is unreachable.",
        "Remove only the affected queue and re-add if necessary. Reset Printing System removes all queues; use as a last resort with consent.",
        "If DHCP changes the printer IP, update the queue or arrange a DHCP reservation."
      ]
    },
    {
      "id": "wifi-setup",
      "title": "Wireless setup / reconnect",
      "warning": "Do not reconnect or reset a working printer unnecessarily; it may interrupt other users.",
      "steps": [
        "Ensure the router has a compatible 2.4 GHz WPA2 network enabled. The G7020 does not support 5 or 6 GHz or WPA3-only Wi-Fi.",
        "Hold the Wireless connect button for about 3 seconds until the setup screen appears.",
        "Continue with the official Canon setup utility or Canon PRINT on a phone. Have the customer enter their own Wi-Fi password.",
        "Print LAN details to confirm the SSID and active connection, then print a test page."
      ],
      "notes": [
        "Ethernet to the same router is a fallback for unreliable wireless."
      ]
    }
  ],
  "links": [
    {
      "type": "reference",
      "label": "Canon — print network settings",
      "url": "https://ij.manual.canon/ij/webmanual/Manual/All/G7000%20series/EN/NTR/ntr_n_01_04.html"
    },
    {
      "type": "manual",
      "label": "Control panel and LCD navigation",
      "url": "https://ij.manual.canon/ij/webmanual/Manual/All/G7000%20series/EN/UG/ug-165.html"
    },
    {
      "type": "setup",
      "label": "Canon Easy WL connect",
      "url": "https://ij.manual.canon/ij/webmanual/Tutorial/G7000%20series/EN/TRL/trl-9100.html"
    },
    {
      "type": "specifications",
      "label": "Canon Canada specifications",
      "url": "https://www.canon.ca/en/product?category=&name=PIXMA_G7020"
    },
    {
      "type": "drivers",
      "label": "G7020 software and manuals (Canon USA)",
      "url": "https://www.usa.canon.com/support/p/pixma-g7020"
    },
    {
      "type": "reference",
      "label": "Apple — add or manage printers on Mac",
      "url": "https://support.apple.com/guide/mac-help/add-and-manage-printers-mh14004/mac"
    }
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
