const key='unitask_cookie_consent',banner=document.getElementById('banner'),overlay=document.getElementById('overlay');
function getConsent(){const item=document.cookie.split('; ').find(x=>x.startsWith(key+'='));if(!item)return null;try{return JSON.parse(decodeURIComponent(item.slice(key.length+1)))}catch{return null}}
function save(a=false,b=false){const value={necessary:true,analytics:!!a,advertising:!!b,savedAt:new Date().toISOString()};document.cookie=key+'='+encodeURIComponent(JSON.stringify(value))+'; Max-Age=15552000; Path=/; SameSite=Lax; Secure';banner.hidden=true;overlay.hidden=true}
function settings(){const c=getConsent();document.getElementById('analytics').checked=!!c?.analytics;document.getElementById('ads').checked=!!c?.advertising;overlay.hidden=false}
document.getElementById('accept').onclick=()=>save(false,false);
document.getElementById('reject').onclick=()=>save(false,false);
document.getElementById('configure').onclick=settings;
document.getElementById('cookie-settings').onclick=settings;
document.getElementById('close').onclick=()=>overlay.hidden=true;
document.getElementById('save-reject').onclick=()=>save(false,false);
document.getElementById('save').onclick=()=>save(document.getElementById('analytics').checked,document.getElementById('ads').checked);
document.getElementById('year').textContent=new Date().getFullYear();
if(!getConsent())banner.hidden=false;