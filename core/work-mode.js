'use strict';
// Device-local presentation mode, not authentication or an access-control boundary.
// The shared bootstrap runs before portal content and derives the deployment root from its own URL.
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports){module.exports=api;return}
 root.NexusWorkMode=api;
 api.connect(root);
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const KEY='nexus-work-mode-v1';
 const read=host=>{try{return host.localStorage.getItem(KEY)==='1'}catch{return false}};
 function save(host,enabled){try{if(enabled)host.localStorage.setItem(KEY,'1');else host.localStorage.removeItem(KEY);return true}catch{return false}}
 function paths(scriptUrl){
  const base=new URL('../',scriptUrl);
  return {base,desk:new URL('techdesk/index.html',base),directory:new URL('techdesk/',base),roadmap:new URL('techdesk/roadmap.html',base)};
 }
 function allowed(url,route){const current=new URL(url);return [route.desk,route.directory,route.roadmap].some(target=>target.origin===current.origin&&target.pathname===current.pathname)}
 function connect(win){
  const doc=win.document,root=doc.documentElement,src=doc.currentScript?.src;if(!src)return null;
  const route=paths(src),originalTitle=doc.title;let active=false,button=null,brand=null,brandName=null,originalHref=null,originalBrand=null,originalPageTitle=originalTitle,notice=null,redirecting=false;
  function isDesk(){return allowed(win.location.href,route)}
  function redirect(){if(!active||isDesk()||win.navigator?.onLine===false||redirecting)return;redirecting=true;try{win.location.replace(route.desk.href)}catch{redirecting=false}}
  function apply(){
   root.toggleAttribute('data-nexus-work-mode',active);
   const away=active&&!isDesk();root.toggleAttribute('data-nexus-work-away',away);
   if(button){
    button.setAttribute('aria-pressed',String(active));
    button.title=active?'Turn off Work mode and restore all Nexus navigation':'Work mode: show only TechDesk';
    if(brand){brand.href=active?route.desk.href:originalHref;if(brandName)brandName.textContent=active?'TECHDESK':originalBrand}
    doc.title=active?(away?'TechDesk · Work mode':new URL(win.location.href).pathname===route.roadmap.pathname?'TechDesk · Roadmap':'TechDesk'):originalPageTitle;
    if(notice){notice.hidden=!away;notice.textContent=win.navigator?.onLine===false?'TechDesk is unavailable offline. Turn off Work mode to use this offline page.':'Opening TechDesk… If it does not open, turn off Work mode and try again.'}
   }
   if(away)redirect();else redirecting=false;
  }
  function sync(){active=read(win);apply()}
  function mount(){
   const inner=doc.querySelector('.portal-header .portal-inner');if(!inner)return;
   originalPageTitle=doc.title;
   brand=inner.querySelector('.portal-brand');brandName=brand?.querySelector('span:last-child');originalHref=brand?.getAttribute('href');originalBrand=brandName?.textContent;
   button=doc.createElement('button');button.type='button';button.className='nexus-work-toggle';button.setAttribute('aria-label','Work mode');const dot=doc.createElement('span');dot.className='nexus-work-indicator';dot.setAttribute('aria-hidden','true');button.append(dot,doc.createTextNode('Work'));inner.append(button);
   notice=doc.createElement('p');notice.className='nexus-work-message';notice.setAttribute('role','status');notice.hidden=true;doc.body.append(notice);
   button.onclick=()=>{
    const next=!active;
    if(next&&!isDesk()&&win.navigator?.onLine===false){win.alert('Open TechDesk when you are online to turn on Work mode.');return}
    if(!save(win,next)){win.alert('Work mode could not be saved in this browser. Check site storage permissions.');return}
    active=next;apply();
   };
   apply();
  }
  sync();if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  win.addEventListener('storage',event=>{if(event.key===KEY||event.key===null)sync()});
  win.addEventListener('pageshow',sync);win.addEventListener('online',()=>{redirecting=false;apply()});
  return Object.freeze({sync});
 }
 return Object.freeze({KEY,read,save,paths,allowed,connect});
});
