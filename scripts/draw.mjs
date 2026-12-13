import {randomInt,randomBytes,createHash} from 'node:crypto';
export const names=['Mami','Catalina','Alvaro','Alex','Chimo','Antonia','Pamela','Oscar','Massimo'];
export function draw(n=9){if(n<2)throw Error('Mínimo dos');let a;do{a=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]];}}while(a.some((v,i)=>v===i+1));return a;}
export const code=()=>randomBytes(12).toString('hex');
export const hash=s=>createHash('sha256').update(s).digest('hex');
