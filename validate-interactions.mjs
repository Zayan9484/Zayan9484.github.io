import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const fixture=JSON.parse(fs.readFileSync(new URL('./validation-fixture.json',import.meta.url)));
class Element{
 constructor(dataset={}){this.dataset=dataset;this.attrs={};this.events={};this.hidden=false;this.value='';this.textContent='';this.focused=false;this.classes=new Set();this.classList={add:c=>this.classes.add(c),remove:c=>this.classes.delete(c),toggle:(c,v)=>v?this.classes.add(c):this.classes.delete(c)};}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}addEventListener(k,fn){this.events[k]=fn}focus(){this.focused=true}async trigger(k,event={}){return this.events[k]?.({currentTarget:this,...event})}
}
const root=new Element(),items=fixture.projects.items.map(d=>new Element(d)),buttons=fixture.projects.filters.map(f=>new Element({filter:f})),count=new Element(),empty=new Element();
root.querySelectorAll=sel=>sel==='[data-category]'?items:buttons;
root.querySelector=sel=>({'.results-count':count,'.empty-message':empty}[sel]??null);
const theme=new Element(),menu=new Element(),nav=new Element(),navlink=new Element(),copy=new Element({copyEmail:'muhammad.zayan9484@gmail.com'}),print=new Element(),toast=new Element(),scheme={},chrome={};
nav.querySelectorAll=()=>[navlink];
const keys={},windows={};let stored={},clipboard='',printed=0;
const docRoot=new Element({theme:'dark'});
const document={documentElement:docRoot,querySelector:s=>({'.theme-toggle':theme,'.menu-toggle':menu,'#main-nav':nav,'[data-copy-email]':copy,'[data-print]':print,'#toast':toast,'meta[name="color-scheme"]':scheme,'meta[name="theme-color"]':chrome}[s]??null),querySelectorAll:()=>[root],addEventListener:(name,fn)=>keys[name]=fn};
const context={document,localStorage:{getItem:k=>stored[k]??null,setItem:(k,v)=>stored[k]=v},navigator:{clipboard:{writeText:async v=>clipboard=v}},window:{print:()=>printed++,addEventListener:(name,fn)=>windows[name]=fn},setTimeout:()=>1,clearTimeout:()=>{}};
vm.runInNewContext(fs.readFileSync(new URL('./docs/assets/app.js',import.meta.url),'utf8'),context);
assert.equal(count.textContent,'8 projects');
for(const [category,expected] of [['cloud',3],['security',2],['systems',1],['ai',2],['all',8]]){await buttons.find(b=>b.dataset.filter===category).trigger('click');assert.equal(items.filter(i=>!i.hidden).length,expected);assert.equal(buttons.find(b=>b.dataset.filter===category).attrs['aria-pressed'],'true');}
assert.equal(docRoot.dataset.theme,'dark');assert.equal(scheme.content,'dark');assert.equal(theme.attrs['aria-label'],'Switch to light mode');
await theme.trigger('click');assert.equal(docRoot.dataset.theme,'light');assert.equal(stored['zayan-theme'],'light');assert.equal(scheme.content,'light');assert.equal(chrome.content,'#f5f7fb');assert.equal(theme.attrs['aria-label'],'Switch to dark mode');
await theme.trigger('click');assert.equal(docRoot.dataset.theme,'dark');assert.equal(stored['zayan-theme'],'dark');
windows.storage({key:'zayan-theme',newValue:'light'});assert.equal(docRoot.dataset.theme,'light');windows.storage({key:'unrelated',newValue:'dark'});assert.equal(docRoot.dataset.theme,'light');windows.storage({key:null,newValue:null});assert.equal(docRoot.dataset.theme,'dark');
context.localStorage.setItem=()=>{throw Error('blocked')};await theme.trigger('click');assert.equal(docRoot.dataset.theme,'light');
// The pre-paint script restores the saved preference and safely defaults to dark.
const boot=fs.readFileSync(new URL('./docs/index.html',import.meta.url),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
for(const saved of ['light','dark','invalid',null]){stored['zayan-theme']=saved;docRoot.dataset.theme='dark';vm.runInNewContext(boot,context);assert.equal(docRoot.dataset.theme,saved==='light'?'light':'dark');}
context.localStorage.getItem=()=>{throw Error('blocked')};docRoot.dataset.theme='dark';vm.runInNewContext(boot,context);assert.equal(docRoot.dataset.theme,'dark');
await menu.trigger('click');assert.equal(menu.attrs['aria-expanded'],'true');assert(nav.classes.has('open'));keys.keydown({key:'Escape'});assert.equal(menu.attrs['aria-expanded'],'false');assert(menu.focused);await menu.trigger('click');await navlink.trigger('click');assert(!nav.classes.has('open'));
await copy.trigger('click');assert.equal(clipboard,'muhammad.zayan9484@gmail.com');context.navigator.clipboard.writeText=async()=>{throw Error('denied')};await copy.trigger('click');assert(toast.textContent.includes('Copy unavailable'));await print.trigger('click');assert.equal(printed,1);
console.log('Passed: project filters; dark default; light/dark toggle; persistence; cross-tab sync; blocked storage; menu/Escape; clipboard; print.');
