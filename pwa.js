(function(){
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e});
window.addEventListener('appinstalled',function(){deferred=null;document.querySelectorAll('.dinex-install .dinex-label').forEach(function(s){s.textContent='App Installed ✓'})});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}
function standalone(){return window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true}
function dialog(title,msg,apk){
var old=document.getElementById('dinex-install-help');if(old)old.remove();
var box=document.createElement('div');box.id='dinex-install-help';
box.style.cssText='position:fixed;inset:0;background:rgba(4,18,43,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px';
var card=document.createElement('div');card.style.cssText='background:#fff;color:#0a1f44;max-width:420px;width:100%;border-radius:16px;padding:24px;font-size:17px;line-height:1.6';
var h=document.createElement('div');h.textContent=title;h.style.cssText='font-size:22px;font-weight:800;margin-bottom:10px';
var p=document.createElement('div');p.textContent=msg;
card.appendChild(h);card.appendChild(p);
if(apk){var dl=document.createElement('a');dl.href='/DINEX.apk';dl.setAttribute('download','DINEX.apk');dl.textContent='অ্যাপ ডাউনলোড করুন (APK)';dl.style.cssText='display:block;text-align:center;margin-top:18px;background:#0b5cff;color:#fff;border-radius:999px;padding:14px 20px;font-size:17px;font-weight:800;text-decoration:none';card.appendChild(dl)}
var ok=document.createElement('button');ok.textContent='বন্ধ করুন';ok.style.cssText='margin-top:12px;background:#fff;color:#0a1f44;border:1px solid #c7d7f5;border-radius:999px;padding:12px 28px;font-size:16px;font-weight:700;cursor:pointer;width:100%';
ok.onclick=function(){box.remove()};box.onclick=function(e){if(e.target===box)box.remove()};
card.appendChild(ok);box.appendChild(card);document.body.appendChild(box)}
async function install(){
if(/android/i.test(navigator.userAgent)){dialog('অ্যাপ ইনস্টল করুন','DINEX অ্যান্ড্রয়েড অ্যাপ ডাউনলোড করতে নিচের বাটনে চাপ দিন। ডাউনলোড শেষ হলে ফাইলটি খুলুন। অ্যান্ড্রয়েড ইনস্টলের অনুমতি চাইতে পারে — অনুমতি দিয়ে Install চাপ দিন।',true);return}
if(!standalone()&&deferred){deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;return}
if(/iphone|ipad|ipod/i.test(navigator.userAgent)){dialog('অ্যাপ ইনস্টল করুন','আইফোনে অ্যাপ ইনস্টল করতে: ১. নিচের Share (শেয়ার) বাটনে চাপ দিন ২. Add to Home Screen বেছে নিন ৩. Add চাপ দিন। তারপর হোম স্ক্রিন থেকে DINEX অ্যাপ খুলুন।',false);return}
dialog('অ্যাপ ইনস্টল করুন','অ্যাপ ইনস্টল করতে ব্রাউজারের মেনু (⋮) খুলুন, তারপর Install app অথবা Add to Home screen বেছে নিন।',false)}
var css=document.createElement('style');
css.textContent='.dinex-install{display:inline-flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:center!important;gap:10px!important;box-sizing:border-box!important;position:static!important;float:none!important;background:#eef2f8;color:#0a1f44;padding:8px 16px 8px 8px;border-radius:999px;text-decoration:none;font-weight:800;border:1px solid #d7e1f2;box-shadow:0 4px 14px rgba(10,31,68,.12);white-space:nowrap;animation:none;transition:none}.dinex-install img{width:36px!important;height:36px!important;min-width:36px;border-radius:10px!important;display:block!important;position:static!important;margin:0!important}.dinex-install .dinex-label{color:#000!important;display:inline-block!important;position:static!important;margin:0!important;line-height:1.2!important}.dinex-install .dinex-new{background:#e11d2e;color:#fff;font-size:11px;font-weight:800;letter-spacing:.06em;padding:3px 8px;border-radius:999px;animation:none}.dinex-install-menu{display:flex!important;width:100%!important;max-width:100%!important;margin:16px 0 8px!important;padding:14px 18px!important;font-size:19px!important;min-height:64px!important}';
document.head.appendChild(css);
function makeBtn(menu){
var btn=document.createElement('a');btn.href='#';
btn.className='dinex-install'+(menu?' dinex-install-menu':'');
var img=document.createElement('img');img.src='/icon-192.png';img.alt='DINEX';
var label=document.createElement('span');label.className='dinex-label';label.textContent=standalone()?'App Installed ✓':'Install App';
var badge=document.createElement('span');badge.className='dinex-new';badge.textContent='NEW';
btn.appendChild(img);btn.appendChild(label);btn.appendChild(badge);
btn.onclick=function(e){e.preventDefault();install()};
return btn}
var menuPlaced=false;
function addButtons(){
document.querySelectorAll('header nav, nav').forEach(function(nav){
if(nav.querySelector('a')&&!nav.querySelector('.dinex-install'))nav.appendChild(makeBtn(false))});
if(menuPlaced&&document.querySelector('.dinex-install-menu'))return;menuPlaced=false;
var startBtn=null;
document.querySelectorAll('a').forEach(function(b){
if(b.textContent.trim().indexOf('Start a project')===0&&!b.closest('main')&&b.getBoundingClientRect().width>100)startBtn=b});
if(!startBtn)return;
/* pill below Start */


if(startBtn&&startBtn.parentNode){menuPlaced=true;var wrap=startBtn.parentNode;wrap.style.setProperty('overflow','visible','important');wrap.style.setProperty('height','auto','important');wrap.style.setProperty('max-height','none','important');if(wrap.parentNode){wrap.parentNode.style.setProperty('overflow','visible','important');wrap.parentNode.style.setProperty('height','auto','important');wrap.parentNode.style.setProperty('max-height','none','important');wrap.style.setProperty('flex-wrap','wrap','important');startBtn.after(makeBtn(true))}else{wrap.insertBefore(makeBtn(true),startBtn.nextSibling)}}}
var timer=null;
new MutationObserver(function(){addButtons()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});document.addEventListener('click',function(){requestAnimationFrame(addButtons)},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addButtons);else addButtons();
})();
