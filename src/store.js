import {demoState,emptyState,validateState} from './domain.js';
const PREFIX='workshop-manager-v01:';
export class LocalRepository{
 constructor(storage=localStorage){this.storage=storage}
 getMode(){try{return this.storage.getItem(PREFIX+'mode')==='sandbox'?'sandbox':'demo'}catch{return 'demo'}}
 load(mode=this.getMode()){let raw;try{raw=this.storage.getItem(PREFIX+mode)}catch{}if(raw){try{return validateState(JSON.parse(raw))}catch(e){throw new Error('Sauvegarde locale illisible. Elle n’a pas été écrasée : '+e.message)}}return mode==='demo'?demoState():emptyState('sandbox')}
 save(s){validateState(s);this.storage.setItem(PREFIX+s.mode,JSON.stringify(s));return s}
 switch(mode){const s=this.load(mode);this.storage.setItem(PREFIX+'mode',mode);return s}
 reset(mode){const s=mode==='demo'?demoState():emptyState('sandbox');return this.save(s)}
 import(text,mode){const data=validateState(JSON.parse(text));if(data.mode!==mode)throw Error('Ce fichier correspond à un autre espace. Changez d’espace avant de restaurer.');return this.save(data)}
}
