const clip=(s,n)=>String(s||"").replace(/\s+/g," ").trim().slice(0,n);
const safeUrl=v=>{try{const u=new URL(v);return(u.protocol==="http:"||u.protocol==="https:")?u.href:""}catch(e){return""}};
const json=(o,st)=>new Response(JSON.stringify(o),{status:st||200,headers:{"content-type":"application/json","cache-control":"no-store"}});
export async function onRequestPost(context){
 const kv=context.env.SHARE_KV;
 if(!kv)return json({error:"kv_not_bound"},501);
 let b;try{b=await context.request.json()}catch(e){return json({error:"bad_json"},400)}
 const payload={t:clip(b.t,180),d:clip(b.d,300),s:clip(b.s,60),c:clip(b.c,40),i:safeUrl(b.i||""),u:safeUrl(b.u||""),ts:Number(b.ts)||0};
 if(!payload.t)return json({error:"title_required"},400);
 const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
 let id="";const rnd=new Uint8Array(7);crypto.getRandomValues(rnd);
 for(const n of rnd)id+=chars[n%chars.length];
 await kv.put(id,JSON.stringify(payload),{expirationTtl:60*60*24*90});
 const origin=new URL(context.request.url).origin;
 return json({id,url:origin+"/s/"+id});
}