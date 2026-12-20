'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),W=require('../core/work-mode.js');
const {routes}=require('../core/navigation-registry.cjs'),{renderPage}=require('../core/navigation-renderer.cjs'),{relativeLink}=require('../core/portal-paths.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
for(const base of ['https://example.test/','https://example.test/Nexus/','https://example.test/custom/prefix/','file:///tmp/nexus/']){
 const routes=W.paths(base+'core/work-mode.js?v=1');
 assert.equal(routes.desk.href,base+'techdesk/index.html');
 assert(W.allowed(base+'techdesk/index.html?x=1#codex',routes));assert(W.allowed(base+'techdesk/',routes));assert(W.allowed(base+'techdesk/roadmap.html#tech-07',routes));assert(!W.allowed(base+'arcade.html',routes));assert(!W.allowed(base+'techdesk-fake/index.html',routes));assert(!W.allowed('https://unrelated.test/techdesk/index.html',routes));
}
function host(page,enabled=false,online=true){
 const base='https://example.test/Nexus/',data=new Map([['game-save','keep'],['nexus-techdesk-v1','keep']]);if(enabled)data.set(W.KEY,'1');
 const attrs=new Set(),events=new Map(),redirects=[],alerts=[];
 class Node{constructor(){this.attrs=new Map();this.children=[];this.textContent='';this.hidden=false}append(...xs){this.children.push(...xs)}setAttribute(k,v){this.attrs.set(k,v)}getAttribute(k){return this.attrs.get(k)??null}set href(v){this.attrs.set('href',v)}get href(){return this.attrs.get('href')}}
 const brand=new Node(),name=new Node();name.textContent="BEN'S NEXUS";brand.setAttribute('href','../index.html');brand.querySelector=()=>name;
 const inner=new Node();inner.querySelector=()=>brand;const body=new Node();
 const doc={documentElement:{toggleAttribute(k,v){v?attrs.add(k):attrs.delete(k)}},currentScript:{src:base+'core/work-mode.js?v=1'},title:"Page · Ben's Nexus",readyState:'complete',querySelector:()=>inner,createElement:()=>new Node(),createTextNode:x=>x,body};
 const win={document:doc,localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},location:{href:base+page,replace:url=>redirects.push(url)},navigator:{onLine:online},addEventListener:(event,fn)=>events.set(event,fn),alert:x=>alerts.push(x)};
 W.connect(win);return {win,data,attrs,events,redirects,alerts,inner,button:inner.children[0],brand,name,doc,body};
}
let h=host('index.html');assert.equal(h.button.getAttribute('aria-pressed'),'false');h.button.onclick();assert.equal(h.data.get(W.KEY),'1');assert.deepEqual(h.redirects,['https://example.test/Nexus/techdesk/index.html']);assert(h.attrs.has('data-nexus-work-away'));
h=host('techdesk/index.html',true);assert.equal(h.redirects.length,0);assert(h.attrs.has('data-nexus-work-mode'));assert.equal(h.button.getAttribute('aria-pressed'),'true');assert.equal(h.name.textContent,'TECHDESK');assert.equal(h.doc.title,'TechDesk');h.button.onclick();assert.equal(h.button.getAttribute('aria-pressed'),'false');assert.equal(h.name.textContent,"BEN'S NEXUS");assert.equal(h.brand.href,'../index.html');assert(!h.attrs.has('data-nexus-work-mode'));assert(!h.data.has(W.KEY));assert.equal(h.data.get('game-save'),'keep');assert.equal(h.data.get('nexus-techdesk-v1'),'keep');
h=host('techdesk/roadmap.html#tech-07',true);assert.equal(h.redirects.length,0);assert.equal(h.doc.title,'TechDesk · Roadmap');
h=host('arcade.html',true);assert.equal(h.redirects.length,1);assert(h.attrs.has('data-nexus-work-away'));
h=host('recipes.html',true,false);assert.equal(h.redirects.length,0);assert(h.attrs.has('data-nexus-work-away'));assert.equal(h.body.children[0].hidden,false);h.button.onclick();assert(!h.attrs.has('data-nexus-work-away'));assert.equal(h.body.children[0].hidden,true);
h=host('recipes.html',false,false);h.button.onclick();assert.equal(h.alerts.length,1);assert(!h.data.has(W.KEY));
h=host('techdesk/index.html');h.data.set(W.KEY,'1');h.events.get('storage')({key:W.KEY});assert(h.attrs.has('data-nexus-work-mode'));h.data.delete(W.KEY);h.events.get('pageshow')();assert(!h.attrs.has('data-nexus-work-mode'));
assert.equal(W.read({get localStorage(){throw Error('blocked')}}),false);assert.equal(W.save({get localStorage(){throw Error('blocked')}},true),false);
for(const file of Object.keys(routes)){const html=read(file),js=relativeLink(file,'core/work-mode.js?v=1'),css=relativeLink(file,'core/work-mode.css?v=1');assert.equal(html.split('src="'+js+'"').length,2,file);assert.equal(html.split('href="'+css+'"').length,2,file);assert(html.indexOf('src="'+js+'"')<html.indexOf('</head>'));assert.equal(renderPage(file,html),html,file+' stale generator output')}
const css=read('core/work-mode.css');assert(css.includes('data-nexus-work-mode] .portal-header .portal-nav'));assert(css.includes('data-nexus-work-mode] .portal-subnav'));assert(!css.includes('.codex-main-categories'));const sw=read('kitchen-sw.js'),shell=JSON.parse(sw.match(/const shell=(\[[^\n]+\])\.map/)[1]);for(const f of ['core/work-mode.js?v=1','core/work-mode.css?v=1'])assert(shell.indexOf(f)>=0&&shell.indexOf(f)<20);
console.log('Work mode: all 43 generated pages, route prefixes, browser-local persistence, redirect, return, cross-tab updates, offline escape and TechDesk preservation verified');
