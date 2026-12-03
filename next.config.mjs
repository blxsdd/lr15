const remotePatterns=[];
if(process.env.SUPABASE_URL){const url=new URL(process.env.SUPABASE_URL);remotePatterns.push({protocol:url.protocol.slice(0,-1),hostname:url.hostname,port:url.port,pathname:'/storage/v1/object/public/cabin-images/**'});}
export default {images:{remotePatterns,qualities:[40,75,90]}};
