/* DINEX live news fetcher (Cloudflare Pages Function).
   Fetches a news RSS feed on the server so the browser has no CORS problems, and caches it for a few minutes.
   Only the news sites listed below are allowed. */
const HOSTS=/(^|\.)(bbci\.co\.uk|bbc\.com|bbc\.co\.uk|cnn\.com|reuters\.com|prothomalo\.com|thedailystar\.net|tbsnews\.net|jamunatv\.com|somoynews\.tv)$/i;
export async function onRequestGet({request}){
  const u=new URL(request.url).searchParams.get("u")||"";
  let t;try{t=new URL(u)}catch(e){return new Response("Bad URL",{status:400})}
  const ok=t.protocol==="https:"&&(HOSTS.test(t.hostname)||(t.hostname==="news.google.com"&&t.pathname.startsWith("/rss"))||(t.hostname==="www.bing.com"&&t.pathname==="/news/search"));
  if(!ok)return new Response("Not allowed",{status:403});
  try{
    const r=await fetch(t.toString(),{headers:{"User-Agent":"Mozilla/5.0 (compatible; DINEXNewsBot/1.0; +https://dinex-website.pages.dev)","Accept":"application/rss+xml, application/xml, text/xml, */*"},cf:{cacheTtl:180,cacheEverything:true}});
    if(!r.ok)return new Response("Upstream "+r.status,{status:502});
    const body=(await r.text()).slice(0,1500000);
    return new Response(body,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=120","X-Content-Type-Options":"nosniff"}});
  }catch(e){return new Response("Fetch failed",{status:502})}
}
