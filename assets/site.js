/* Meta-gebeurtenissen: worden alleen verstuurd als de bezoeker cookies aanvaardde */
window.bloomTrack=function(n,p,eigen){try{if(window.fbq)fbq(eigen?'trackCustom':'track',n,p||{})}catch(e){}
try{if(window.gtag){var g={Lead:'generate_lead',ViewContent:'bekijk_dienst',Contact:'contact',BrochureDownload:'brochure_download',FormulierGestart:'formulier_gestart',InstagramKlik:'instagram_klik',PaginaGelezen:'pagina_gelezen'}[n]||n;gtag('event',g,p||{})}}catch(e){}};
(function(){
var dienst={'/the-bloom-frame/':'The Bloom Frame','/the-bloom-bar/':'The Bloom Bar','/the-bloom-florals/':'The Bloom Florals'}[location.pathname];
var gedaan=false,diep=false;
function bekeken(){if(gedaan||!(window.fbq||window.gtag))return;gedaan=true;
if(dienst)bloomTrack('ViewContent',{content_name:dienst,content_category:'Dienst'});}
bekeken();
var laad=window.bloomLoadPixel;
if(laad)window.bloomLoadPixel=function(){laad();bekeken()};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
if(/\.pdf($|\?)/i.test(h)||a.hasAttribute('download')){bloomTrack('BrochureDownload',{content_name:dienst||document.title,bestand:h},true);
/* melding per mail via Formspree, zoals op de vorige site (anoniem, los van cookies) */
var naam=/bar/i.test(h)?'The Bloom Bar':/frame/i.test(h)?'The Bloom Frame':(dienst||h);
var fsu=document.body.getAttribute('data-fs');
if(fsu)try{fetch(fsu,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'📄 PDF gedownload: '+naam,type:'PDF-download',brochure:naam,moment:new Date().toLocaleString('nl-BE',{dateStyle:'long',timeStyle:'short'}),pagina:location.href})}).catch(function(){})}catch(x){}}
else if(/^mailto:/i.test(h))bloomTrack('Contact',{methode:'E-mail'});
else if(/^tel:/i.test(h))bloomTrack('Contact',{methode:'Telefoon'});
else if(/wa\.me|whatsapp/i.test(h))bloomTrack('Contact',{methode:'WhatsApp'});
else if(/instagram\.com/i.test(h))bloomTrack('InstagramKlik',{pagina:location.pathname},true);});
var fs=document.getElementById('f'),begon=false;
if(fs)fs.addEventListener('focusin',function(){if(begon)return;begon=true;bloomTrack('FormulierGestart',{content_name:fs.getAttribute('data-dienst')||'Contact'},true)});
window.addEventListener('scroll',function(){if(diep)return;var h=document.documentElement;
if((h.scrollTop+innerHeight)/h.scrollHeight>=.75){diep=true;bloomTrack('PaginaGelezen',{pagina:location.pathname},true)}},{passive:true});
})();
(function(){
var $=function(i){return document.getElementById(i)},B=document.body,FS=B.getAttribute('data-fs'),GS=B.getAttribute('data-gs');
var m=$('menu'),b=$('mb');
if(m&&b){var t=function(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=function(e){e.stopPropagation();t(!m.classList.contains('open'))};m.onclick=function(e){e.stopPropagation()};
document.addEventListener('click',function(){t(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')t(false)});
if($('mc'))$('mc').onclick=function(){t(false)}}
var f=$('f');
if(f){var hp=document.createElement('input');hp.type='text';hp.name='_gotcha';hp.tabIndex=-1;hp.autocomplete='off';hp.style.cssText='position:absolute;left:-9999px';f.appendChild(hp);
f.addEventListener('submit',function(e){e.preventDefault();
var dt=f.querySelector('input[type=date]');
var d={_subject:'Nieuwe aanvraag — '+document.title.split('|')[0].trim()+(dt&&dt.value?' — '+dt.value.split('-').reverse().join('/'):''),pagina:location.href,dienst:f.getAttribute('data-dienst')||'',_gotcha:hp.value};
f.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(x){if(!x.value)return;
if(x.type==='email'){d.email=x.value;return}
var l=document.querySelector('label[for="'+x.id+'"]');d[x.getAttribute('data-k')||(l?l.textContent:x.id)]=x.value});
if(!d.dienst)d.dienst=d['Gewenste dienst']||'Contact';
var bt=f.querySelector('button[type=submit]'),tx=bt.textContent;bt.disabled=true;bt.textContent='Bezig met verzenden...';
fetch(FS,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;
if(GS)fetch(GS,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)}).catch(function(){});
bloomTrack('Lead',{content_name:d.dienst||'Contact',content_category:'Formulier'});f.style.display='none';$('ty').style.display='block';$('ty').scrollIntoView({behavior:'smooth',block:'center'})}).catch(function(){bt.disabled=false;bt.textContent=tx;alert('Er liep iets fout. Probeer opnieuw of mail naar Bloom_byjana@outlook.com')})})}
})();
