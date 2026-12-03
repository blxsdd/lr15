import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {createClient} from '@supabase/supabase-js';
try {process.loadEnvFile('.env.local')} catch(e){if(e.code!=='ENOENT')throw e;}
const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!url||!key)throw Error('Set SUPABASE_URL and SUPABASE_KEY in .env.local');
const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const files=(await readdir('cabin-images')).filter(n=>/^cabin-\d{3}\.(jpe?g|png|webp)$/i.test(n));
if(!files.length)throw Error('Put cabin-001.jpg ... cabin-008.jpg (or PNG/WebP) in cabin-images/ first.');
for(const filename of files){
 const name=filename.match(/\d{3}/)[0],ext=path.extname(filename).toLowerCase();
 const {data:row,error:lookupError}=await db.from('cabins').select('id').eq('name',name).maybeSingle();if(lookupError)throw lookupError;if(!row){console.warn('No matching cabin',name);continue;}
 const {error}=await db.storage.from('cabin-images').upload(filename,await readFile(path.join('cabin-images',filename)),{upsert:true,contentType:ext==='.png'?'image/png':ext==='.webp'?'image/webp':'image/jpeg'});if(error)throw error;
 const {data:{publicUrl}}=db.storage.from('cabin-images').getPublicUrl(filename);
 const result=await db.from('cabins').update({image:publicUrl}).eq('id',row.id);if(result.error)throw result.error;
 console.log('Uploaded and linked cabin',name);
}
