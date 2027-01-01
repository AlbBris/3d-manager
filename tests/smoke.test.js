import test from 'node:test';
import assert from 'node:assert/strict';
// Minimal document harness: detects render-time JS errors across routes without
// pretending to be a browser layout or interaction test.
test('rendu initial et navigation des 11 vues',async()=>{
 const nodes=new Map(),events={},winEvents={};
 const elem=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',open:false,classList:{add(){},remove(){}},addEventListener(){},showModal(){this.open=true},close(){this.open=false}});return nodes.get(id)};
 globalThis.document={querySelector:elem,addEventListener:(k,fn)=>events[k]=fn,title:''};
 globalThis.location={hash:'',protocol:'file:'};
 globalThis.window={addEventListener:(k,fn)=>winEvents[k]=fn,scrollTo(){}};
 globalThis.localStorage={getItem:()=>null,setItem(){}};
 await import('../src/app.js');
 const pages={home:'Tableau de bord',machines:'Imprimantes',stock:'Stocks et consommables',orders:'Commandes',clients:'Clients',planning:'Planning de production',prints:'Impressions',finance:'Finances et rentabilité',projects:'Projets',analyses:'Analyses',settings:'Paramètres'};
 for(const [route,title] of Object.entries(pages)){location.hash='#'+route;winEvents.hashchange();assert.ok(elem('#app').innerHTML.includes('<h1>'+title+'</h1>'),route)}
 for(const action of ['new-machine','new-lot','new-client','new-order','new-payment','new-expense','new-project','edit-settings','quick-menu']){events.click({target:{closest:()=>({dataset:{action}})}});assert.ok(elem('#modal').innerHTML.includes('modal-title'),action)}
});
