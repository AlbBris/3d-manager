export const VERSION='0.1.0';
export const SCHEMA_VERSION=1;
export const COLLECTIONS=['machines','lots','movements','clients','orders','tasks','attempts','payments','expenses','projects'];
export const uid=(prefix='id')=>prefix+'-'+(globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2)+Date.now().toString(36));
export const money=n=>Math.round((Number(n)+Number.EPSILON)*100)/100;
export const asNumber=(v,name='Valeur',min=0)=>{if(v===null||v===undefined||String(v).trim()===''||!Number.isFinite(Number(v))||Number(v)<min)throw new Error(name+' invalide.'); return Number(v)};
export const emptyState=(mode='sandbox')=>({schemaVersion:SCHEMA_VERSION,mode,workshop:{id:uid('atelier'),name:'Atelier d’Effiat',referenceDate:new Date().toISOString().slice(0,10),electricity:0.25,labor:15,minimum:8,mark:30,openingCash:0},...Object.fromEntries(COLLECTIONS.map(k=>[k,[]]))});
export function demoState(){
 const s=emptyState('demo');s.workshop={...s.workshop,id:'atelier-demo',referenceDate:'2026-11-30',openingCash:100};
 s.machines=[
 {id:'m-a1',name:'Bambu Lab A1 Combo',technology:'FDM',volume:'256 × 256 × 256 mm',accessory:'AMS Lite',materials:'PLA, PETG, TPU, PVA',acquisition:450,lifeHours:3000,maintenanceRate:.08,powerW:120,status:'Disponible',archived:false,notes:'Données économiques fictives.'},
 {id:'m-mars',name:'Elegoo Mars 2',technology:'Résine',volume:'129 × 80 × 150 mm',accessory:'LCD 2K',materials:'Résine UV 405 nm',acquisition:200,lifeHours:2000,maintenanceRate:.06,powerW:50,status:'Disponible',archived:false,notes:'Données économiques fictives.'}];
 s.lots=[
 {id:'B-001',name:'PLA noir',category:'Filament',material:'PLA',brand:'Bambu Lab',color:'#242b31',unit:'g',initial:1000,qty:120,tare:250,price:22,location:'Meuble A01',min:150,source:'Estimé'},
 {id:'B-002',name:'PLA blanc',category:'Filament',material:'PLA',brand:'Bambu Lab',color:'#e4e6e9',unit:'g',initial:1000,qty:840,tare:250,price:21,location:'Meuble A02',min:150,source:'Mesuré'},
 {id:'B-003',name:'PETG gris',category:'Filament',material:'PETG',brand:'Bambu Lab',color:'#8593a0',unit:'g',initial:1000,qty:680,tare:250,price:23,location:'Meuble B01',min:150,source:'Estimé'},
 {id:'B-004',name:'PLA bleu',category:'Filament',material:'PLA',brand:'Bambu Lab',color:'#3874c9',unit:'g',initial:1000,qty:1000,tare:250,price:21,location:'Meuble A04',min:150,source:'Confirmé'},
 {id:'R-001',name:'Résine grise',category:'Résine',material:'Résine',brand:'Elegoo',color:'#a6a8ad',unit:'ml',initial:1000,qty:700,tare:0,price:27,location:'Armoire résines',min:150,source:'Estimé'},
 {id:'C-001',name:'Inserts M3',category:'Consommable',material:'Insert',brand:'Standard',color:'#bd9851',unit:'u',initial:100,qty:43,tare:0,price:8,location:'Tiroir C03',min:10,source:'Confirmé'}];
 s.movements=s.lots.flatMap(l=>[{id:'mv-in-'+l.id,lotId:l.id,kind:'Entrée',delta:l.initial,date:'2026-11-01',source:'Confirmé'},...(l.qty===l.initial?[]:[{id:'mv-use-'+l.id,lotId:l.id,kind:'Consommations historiques',delta:l.qty-l.initial,date:'2026-11-28',source:l.source}])]);
 s.clients=[{id:'c1',name:'Client démo 01',email:'',phone:'',notes:''},{id:'c2',name:'Client démo 02',email:'',phone:'',notes:''},{id:'c3',name:'Client démo 03',email:'',phone:'',notes:''}];
 s.orders=[
 {id:'CMD-001',clientId:'c1',name:'Support personnalisé',channel:'Leboncoin',qty:1,commercial:'Confirmée',production:'Livrée',due:'2026-11-27',delivered:'2026-11-25',price:34.9,actualCost:18.4,costKnown:true},
 {id:'CMD-002',clientId:'c2',name:'Pièce de remplacement',channel:'Contact direct',qty:1,commercial:'Confirmée',production:'Livrée',due:'2026-11-20',delivered:'2026-11-19',price:48.6,actualCost:25.3,costKnown:true},
 {id:'CMD-003',clientId:'c3',name:'Petite série',channel:'Leboncoin',qty:6,commercial:'Confirmée',production:'Livrée',due:'2026-11-24',delivered:'2026-11-24',price:65,actualCost:34,costKnown:true},
 {id:'CMD-004',clientId:'c1',name:'Prototype résine',channel:'Contact direct',qty:3,commercial:'Confirmée',production:'Livrée',due:'2026-11-25',delivered:'2026-11-25',price:42,actualCost:22,costKnown:true},
 {id:'CMD-005',clientId:'c2',name:'Accessoires sur mesure',channel:'Leboncoin',qty:4,commercial:'Confirmée',production:'Livrée',due:'2026-11-30',delivered:'2026-11-30',price:58,actualCost:32,costKnown:true},
 {id:'CMD-006',clientId:'c1',name:'Support sur mesure',channel:'Leboncoin',qty:2,commercial:'Confirmée',production:'En impression',due:'2026-12-01',price:28,actualCost:0,costKnown:false},
 {id:'CMD-007',clientId:'c3',name:'Pièce de réparation',channel:'Bouche-à-oreille',qty:1,commercial:'Confirmée',production:'Planifiée',due:'2026-12-02',price:22,actualCost:0,costKnown:false},
 {id:'CMD-008',clientId:'c2',name:'Série de 6 supports',channel:'Leboncoin',qty:6,commercial:'Confirmée',production:'Planifiée',due:'2026-12-04',price:45,actualCost:0,costKnown:false},
 {id:'CMD-009',clientId:'c3',name:'Pièce personnalisée urgente',channel:'Leboncoin',qty:2,commercial:'Confirmée',production:'En attente de matière',due:'2026-12-01',price:28.5,actualCost:0,costKnown:false},
 {id:'CMD-010',clientId:'c1',name:'Boîtier électronique',channel:'Leboncoin',qty:1,commercial:'Devis envoyé',production:'À préparer',due:'2026-12-06',price:32,actualCost:0,costKnown:false}];
 s.tasks=[
 {id:'P001',orderId:'CMD-006',machineId:'m-a1',name:'Support sur mesure',date:'2026-11-30',start:'09:05',minutes:385,lotId:'B-001',need:75,qty:2,status:'En cours'},
 {id:'P002',orderId:'CMD-007',machineId:'m-a1',name:'Pièce de réparation',date:'2026-11-30',start:'15:30',minutes:210,lotId:'B-003',need:90,qty:1,status:'Planifiée'},
 {id:'P003',orderId:'CMD-008',machineId:'m-a1',name:'Série de 6 supports',date:'2026-12-01',start:'08:00',minutes:430,lotId:'B-002',need:240,qty:6,status:'Planifiée'},
 {id:'P004',projectId:'pr-ortho',machineId:'m-mars',name:'Prototype Ortho’Lab',date:'2026-12-01',start:'09:00',minutes:175,lotId:'R-001',need:100,qty:3,status:'Planifiée'},
 {id:'P005',orderId:'CMD-009',machineId:null,name:'Pièce personnalisée urgente',date:null,start:null,minutes:200,lotId:'B-001',need:180,qty:2,status:'À planifier'}];
 s.attempts=[{id:'IMP-001',taskId:'P001',machineId:'m-a1',status:'En cours',good:0,bad:0,minutes:0,material:0,cost:0},{id:'IMP-002',taskId:null,machineId:'m-a1',status:'Échouée',good:0,bad:2,minutes:100,material:85,cost:12.4,date:'2026-11-20',includedInOrderCost:true}];
 s.payments=[20,48.6,50,42,29.4].map((amount,i)=>({id:'pay'+i,orderId:'CMD-'+String(i+1).padStart(3,'0'),amount,date:'2026-11-30',type:'Encaissement'}));
 s.expenses=[{id:'dep1',name:'Réapprovisionnement filament',kind:'Stock',amount:48,date:'2026-11-15'},{id:'dep2',name:'Charges générales',kind:'Charge fixe',amount:12,date:'2026-11-30'}];
 s.projects=[{id:'pr-ortho',name:'Ortho’Lab 3D',type:'Prototype',description:'Projet de conception et de fabrication.'}];
 return s;
}
export function machineRate(m,electricity){return {machine:m.acquisition/Math.max(1,m.lifeHours)+m.maintenanceRate,energy:m.powerW/1000*electricity}}
export const statusMachine=(s,m)=>s.attempts.some(a=>a.machineId===m.id&&a.status==='En cours')?'En impression':m.status;
export const orderPaid=(s,id)=>money(s.payments.filter(p=>p.orderId===id).reduce((a,p)=>a+p.amount,0));
export const orderDue=(s,o)=>Math.max(0,money(o.price-orderPaid(s,o.id)));
export const lotNeed=(s,id)=>s.tasks.filter(t=>t.lotId===id&&!['Terminée','Annulée'].includes(t.status)).reduce((a,t)=>a+t.need,0);
export const lotValue=l=>money(l.qty/l.initial*l.price);
export const activeOrders=s=>s.orders.filter(o=>o.commercial!=='Annulée'&&!['Livrée','Clôturée'].includes(o.production));
export const completeOrders=s=>s.orders.filter(o=>['Livrée','Clôturée'].includes(o.production)&&o.delivered);
export function finances(s){
 const orders=completeOrders(s),revenue=money(orders.reduce((a,o)=>a+o.price,0)),direct=money(orders.reduce((a,o)=>a+(o.costKnown?o.actualCost:0),0)),paid=money(s.payments.reduce((a,p)=>a+p.amount,0)),spending=money(s.expenses.reduce((a,e)=>a+e.amount,0)),fixed=money(s.expenses.filter(e=>e.kind==='Charge fixe').reduce((a,e)=>a+e.amount,0)),incomplete=orders.filter(o=>!o.costKnown).length;
 return {revenue,direct,paid,spending,fixed,result:money(revenue-direct-fixed),incomplete,receivable:money(orders.reduce((a,o)=>a+orderDue(s,o),0)),cash:money(s.workshop.openingCash+paid-spending),loss:money(s.attempts.filter(a=>a.status==='Échouée').reduce((a,t)=>a+t.cost,0))};
}
export function adjustLot(s,id,quantity,source='Mesuré'){
 const l=s.lots.find(x=>x.id===id);if(!l)throw new Error('Lot introuvable.');
 const q=asNumber(quantity,'Quantité');if(q>l.initial)throw new Error('Quantité supérieure au stock initial.');
 if(q===l.qty)return false;const delta=q-l.qty;l.qty=q;l.source=source;
 s.movements.push({id:uid('mv'),lotId:id,kind:'Correction',delta,date:new Date().toISOString().slice(0,10),source});return true;
}
export function recordPayment(s,orderId,amount,date){const o=s.orders.find(x=>x.id===orderId);if(!o||o.commercial==='Annulée')throw new Error('Commande indisponible.');let value=money(asNumber(amount,'Montant',.01));if(value>orderDue(s,o))throw new Error('Montant supérieur au reste à payer.');s.payments.push({id:uid('pay'),orderId,amount:value,date,type:'Encaissement'});}
export function quote({grams,pricePerKg,hours,machineRate,energyRate,minutes,labor,extras,mark,minimum}){const cost=grams/1000*pricePerKg+hours*(machineRate+energyRate)+minutes/60*labor+extras;if(mark<0||mark>=100)throw Error('Taux de marque invalide');const target=Math.max(minimum,cost/(1-mark/100));return {cost,price:target,profit:target-cost,mark:target?(target-cost)/target*100:0}}
export function validateState(s){
 if(!s||s.schemaVersion!==SCHEMA_VERSION||!s.workshop||!['demo','sandbox'].includes(s.mode))throw new Error('Format de sauvegarde incompatible.');
 if(typeof s.workshop.name!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s.workshop.referenceDate))throw new Error('Atelier invalide.');
 const storedNumber=(v,k,min=0)=>{if(typeof v!=='number')throw Error('Nombre attendu : '+k);return asNumber(v,k,min)};
 for(const k of ['electricity','labor','minimum','mark','openingCash'])storedNumber(s.workshop[k],k,k==='openingCash'?-Infinity:0);if(s.workshop.mark>=100)throw Error('Taux de marque invalide.');
 for(const key of COLLECTIONS){if(!Array.isArray(s[key]))throw new Error('Collection manquante : '+key);const ids=new Set();for(const record of s[key]){if(!record||typeof record.id!=='string'||ids.has(record.id))throw Error('Identifiant invalide : '+key);ids.add(record.id)}}
 const exists=(key,id)=>s[key].some(x=>x.id===id);
 for(const l of s.lots){if(typeof l.name!=='string'||!['g','ml','u'].includes(l.unit)||!['Filament','Résine','Consommable'].includes(l.category))throw Error('Lot invalide.');for(const k of ['initial','qty','tare','price','min'])storedNumber(l[k],k,k==='initial'?.001:0);if(l.qty>l.initial)throw Error('Stock incohérent.');const delta=s.movements.filter(m=>m.lotId===l.id).reduce((a,m)=>a+Number(m.delta),0);if(Math.abs(delta-l.qty)>0.001)throw Error('Historique de stock incohérent.')}
 for(const m of s.movements){if(!exists('lots',m.lotId)||!Number.isFinite(m.delta))throw Error('Mouvement invalide.')}
 for(const m of s.machines){if(typeof m.name!=='string'||!['FDM','Résine','Autre'].includes(m.technology))throw Error('Machine invalide.');for(const k of ['acquisition','lifeHours','maintenanceRate','powerW'])storedNumber(m[k],k,k==='lifeHours'?1:0);}
 for(const o of s.orders){if(typeof o.name!=='string'||(o.clientId&&!exists('clients',o.clientId)))throw Error('Commande invalide.');storedNumber(o.price,'Prix');storedNumber(o.actualCost,'Coût');if(!Number.isInteger(o.qty)||o.qty<1)throw Error('Quantité invalide.');if(orderPaid(s,o.id)>o.price+.001)throw Error('Paiement excédentaire.')}
 for(const p of s.payments){if(!exists('orders',p.orderId))throw Error('Paiement orphelin.');storedNumber(p.amount,'Paiement',.01)}
 for(const e of s.expenses)storedNumber(e.amount,'Dépense',.01);
 for(const t of s.tasks){if(t.machineId&&!exists('machines',t.machineId)||t.orderId&&!exists('orders',t.orderId)||t.projectId&&!exists('projects',t.projectId)||t.lotId&&!exists('lots',t.lotId))throw Error('Tâche orpheline.');storedNumber(t.minutes,'Durée');storedNumber(t.need,'Besoin');}
 for(const a of s.attempts){if(a.machineId&&!exists('machines',a.machineId)||a.taskId&&!exists('tasks',a.taskId))throw Error('Tentative orpheline.');storedNumber(a.cost,'Coût');}
 return s;
}
