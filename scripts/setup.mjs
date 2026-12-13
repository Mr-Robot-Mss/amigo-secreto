import {writeFileSync,existsSync} from 'node:fs';
import {names,draw,code,hash} from './draw.mjs';
const files=['sorteo-privado.sql','invitaciones-privadas.txt'];
if(files.some(existsSync)){console.error('Ya existen archivos privados. No se sobrescriben.');process.exit(1);}
const a=draw();const codes=names.map(()=>code());
const rows=names.map((n,i)=>`(${i+1}, '${n}', ${a[i]}, '${hash(codes[i])}')`).join(',\n');
writeFileSync(files[0],`begin;\ninsert into public.polluelos (id,name,recipient_id,code_hash) values\n${rows};\ncommit;\n`,{mode:0o600,flag:'wx'});
writeFileSync(files[1],names.map((n,i)=>`${n}: ${codes[i]}`).join('\n')+'\n',{mode:0o600,flag:'wx'});
console.log('Archivos privados creados. Ejecuta el SQL en Supabase y envía cada código por separado.');
