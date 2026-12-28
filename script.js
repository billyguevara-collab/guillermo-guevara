const IMGS={"e6": {"s": "img/e6.webp", "w": 170, "h": 170}, "e9": {"s": "img/e9.webp", "w": 170, "h": 170}, "c1": {"s": "img/c1.webp", "w": 700, "h": 700}, "p487": {"s": "img/p487.webp", "w": 628, "h": 887}, "e10": {"s": "img/e10.webp", "w": 170, "h": 170}, "e12": {"s": "img/e12.webp", "w": 170, "h": 170}, "r20": {"s": "img/r20.webp", "w": 113, "h": 113}, "e11": {"s": "img/e11.webp", "w": 170, "h": 170}, "c2": {"s": "img/c2.webp", "w": 700, "h": 700}, "e7": {"s": "img/e7.webp", "w": 170, "h": 170}, "e1": {"s": "img/e1.webp", "w": 170, "h": 170}, "e2": {"s": "img/e2.webp", "w": 170, "h": 170}, "e3": {"s": "img/e3.webp", "w": 170, "h": 170}, "c7": {"s": "img/c7.webp", "w": 800, "h": 800}, "c3": {"s": "img/c3.webp", "w": 1000, "h": 1000}, "p7": {"s": "img/p7.webp", "w": 829, "h": 553}, "m0": {"s": "img/m0.webp", "w": 720, "h": 404}, "e5": {"s": "img/e5.webp", "w": 170, "h": 170}, "r11": {"s": "img/r11.webp", "w": 1000, "h": 531}, "r16": {"s": "img/r16.webp", "w": 1000, "h": 531}, "c4": {"s": "img/c4.webp", "w": 1000, "h": 1000}, "r12": {"s": "img/r12.webp", "w": 150, "h": 150}, "e13": {"s": "img/e13.webp", "w": 1300, "h": 1300}, "e14": {"s": "img/e14.webp", "w": 700, "h": 700}, "p491": {"s": "img/p491.webp", "w": 628, "h": 889}, "c6": {"s": "img/c6.webp", "w": 1300, "h": 1300}, "e8": {"s": "img/e8.webp", "w": 170, "h": 170}, "p10": {"s": "img/p10.webp", "w": 750, "h": 400}, "e0": {"s": "img/e0.webp", "w": 170, "h": 170}, "c0": {"s": "img/c0.webp", "w": 700, "h": 700}, "spa": {"s": "img/spa.webp", "w": 1300, "h": 1300}, "e4": {"s": "img/e4.webp", "w": 170, "h": 170}, "m1": {"s": "img/m1.webp", "w": 1280, "h": 720}, "por": {"s": "img/por.webp", "w": 1216, "h": 1294}, "c5": {"s": "img/c5.webp", "w": 800, "h": 800}, "p0": {"s": "img/p0.webp", "w": 1000, "h": 1000}, "p20": {"s": "img/p20.webp", "w": 620, "h": 545}, "p9": {"s": "img/p9.webp", "w": 730, "h": 486}}
const urls=[null,null,null,null,null,null,null,"https://www.latempestad.mx/silencio-selectivo-bosque-vacio-entrevista/","https://cultura.unam.mx/evento/el-aleph-cantera-oriente","https://casadellago.unam.mx/nuevo/evento/the-listening-biennial-2026","https://www.4-33mag.com/bosque-vacio-chez-les-lacandons-lecoute-est-relationnelle-et-intentionnelle/","https://daily.bandcamp.com/best-field-recordings/the-best-field-recordings-on-bandcamp-february-2026","https://acloserlisten.com/2026/02/19/bosque-vacio-aves-de-naha/","https://dinzuartefacts.bandcamp.com/album/aves-de-nah","https://www.thewire.co.uk/issues/charts/2024-rewind-contributors-charts","https://reader.exacteditions.com/issues/117180/spread/1","https://daily.bandcamp.com/best-field-recordings/the-best-field-recordings-on-bandcamp-august-2024","https://audiocrackle.blogspot.com/2024/08/non-music-roundup-aug-24.html?m=1","https://flamingpines.bandcamp.com/album/cantera-oriente","https://musica.nexos.com.mx/2023/01/11/lam-y-guevara-dos-muestras-de-la-electronica-nacional/","https://depositosonoro.com/2019/08/12/guevara-estreno-ataraxia-electronica-de-grietas-flexibles-y-multidimensionales/","https://staticdiscos.com/portfolio/103/","https://videobar.bandcamp.com/album/still","https://staticdiscos.com/sta070/","https://archive.org/details/filtro.008","https://staticdiscos.com/sta018/","https://staticdiscos.com/sta003/","https://staticdiscos.com/sta090/","https://staticdiscos.com/sta042/","https://www.discogs.com/release/4395576-Dark-Party-Feets-Flats","https://www.g-guevara.net/","https://www.discogs.com/de/release/117329-Various-Parapulse-Tuck","https://www.discogs.com/release/12955928-Various-Emergente-Un-Retrato-De-La-Escena-Alternativa-Mexicana","https://staticdiscos.com/sta129/","https://staticdiscos.com/sta128/","https://flamingpines.bandcamp.com/album/niebla","https://staticdiscos.com/sta103/","https://player.vimeo.com/video/350654528"]
const albums=[
[2026,'Aves de Nahá','Bosque Vacío','Dinzu Artefacts','Cassette / Digital',13],
[2024,'Cantera Oriente','Bosque Vacío','Flaming Pines','CD / Digital',18],
[2022,'Still','Videobar','Autoeditado|Self-released','Digital',22],
[2019,'Ataraxia','Guevara','Static Discos','Digital',36],
[2014,'Acoxxpa','Kampion','Static Discos','Digital',23],
[2006,'Infrarrojo','Duopandamix','Static Discos','CD',25],
[2005,'Invisible','Kampion','Filtro','Digital',24],
[2003,'Afternuclearbomb','Duopandamix','Static Discos','CD',26]]
const collab=[
[2017,'Static Discos 15','Meteorix · Duopandamix',27],[2013,'Low and Behold','Motor · Kampion',28],[2012,'Residual Stock','Moscomonoblock · Kampion'],[2010,'Dark Party — Feets / Flats','Flats · Duopandamix remix',29],[2007,'Antiguo Autómata Mexicano — Kraut Slut','Mitte · Kampion remix'],[2007,'Histéresis','Dreamy Snapshot · Kampion'],[2007,'Kobol — Extempore','Dreamy Snapshot · Kampion remix'],[2006,'Región 4','Popotla Sound Machine · Kampion'],[2004,'Electronic Latin Freaks','Mandarín · Duopandamix'],[2004,'Terrestre — Secondary Inspection','Ultratumba · Duopandamix remix'],[2003,'Stock — A Static Discos Compilation','Tuinpix · Duopandamix'],[2003,'Parapulse Tuck','Circuito Interior · Duopandamix',31],[2002,'Emergente','Mandarín · Duopandamix',32]]
const covers=["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7"]
const photos={"7": "p7", "9": "p9", "10": "p10", "0": "p0", "491": "p491", "487": "p487", "20": "p20"}
const pressImages={"11": "r11", "16": "r16", "12": "r12", "20": "r20"}
const news=[
['Octubre|October',2026,[
[7,photos[7],'Bosque Vacío · Voces del entorno|Bosque Vacío · Voices of the surroundings','La Tempestad · Entrevista de Atahualpa Espinosa|La Tempestad · Interview by Atahualpa Espinosa']]],
['Mayo|May',2026,[
[8,covers[1],'Cantera Oriente en vivo en el Festival El Aleph|Cantera Oriente live at Festival El Aleph','14 · Bosque Vacío · Auditorio del MUAC, UNAM'],
[9,photos[9],'Aves de Nahá en The Listening Biennial|Aves de Nahá at The Listening Biennial','07 · Bosque Vacío · Casa del Lago UNAM']]],
['Marzo|March',2026,[
[11,pressImages[11],'Aves de Nahá entre las mejores grabaciones de campo de febrero|Aves de Nahá among February’s best field recordings','Bandcamp Daily · Bosque Vacío'],
[10,photos[10],'La escucha en la comunidad lacandona de Nahá|Listening in the Lacandon community of Nahá','4′33 Magazine · Entrevista con Bosque Vacío|4′33 Magazine · Interview with Bosque Vacío']]],
['Febrero|February',2026,[
[13,photos[0],'Bosque Vacío publica Aves de Nahá|Bosque Vacío releases Aves de Nahá','Dinzu Artefacts · Casete y digital|Dinzu Artefacts · Cassette and digital'],
[12,pressImages[12],'Reseña de Aves de Nahá|Aves de Nahá reviewed','A Closer Listen · Gianmarco Del Re']]],
['Diciembre|December',2024,[
[14,photos[491],'Cantera Oriente en la selección anual de Juan San Cristóbal Lizama|Cantera Oriente in Juan San Cristóbal Lizama’s year-end selection','The Wire 491/492 · 2024 Rewind · Contributors’ Charts']]],
['Septiembre|September',2024,[
[15,photos[487],'The Wire reseña Cantera Oriente|The Wire reviews Cantera Oriente','The Wire 487 · Bosque Vacío'],
[16,pressImages[16],'Cantera Oriente entre las mejores grabaciones de campo de agosto|Cantera Oriente among August’s best field recordings','Bandcamp Daily · Matthew Blackwell']]],
['Agosto|August',2024,[
[17,covers[1],'Cantera Oriente en Non-Music Roundup|Cantera Oriente in Non-Music Roundup','Audio Crackle · Bosque Vacío'],
[18,covers[1],'Bosque Vacío publica Cantera Oriente|Bosque Vacío releases Cantera Oriente','Flaming Pines · CD y digital|Flaming Pines · CD and digital']]],
['Enero|January',2023,[
[19,covers[2],'Lam y Guevara, dos muestras de la electrónica nacional|Lam and Guevara, two examples of Mexican electronic music','Nexos · Videobar · Still']]],
['Agosto|August',2019,[
[20,pressImages[20],'Ataraxia en Depósito Sonoro|Ataraxia in Depósito Sonoro','Depósito Sonoro · Guevara']]],
['Julio|July',2019,[
[21,covers[3],'Guevara publica Ataraxia|Guevara releases Ataraxia','Static Discos · STA103']]]]
const mix='Mezcla|Mixing',master='Masterización|Mastering',both='Mezcla y masterización|Mixing and mastering'
function credit(i){let [y,t,a,l,f,u]=albums[i];return [y,a+' — '+t,i<3?both:mix,u]}
const credits=[credit(0),[2025,'Space Test Program','Masterización y mezcla adicional|Mastering and additional mixing',33],[2025,'Ismael Pinkler, Nicolás Bacal — Nocturnos',master,34],credit(1),credit(2),[2022,'Leena Lee & Vania Fortuna — Niebla',master,35],...albums.slice(3).map((_,i)=>credit(i+3))]
const extras=["e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "e11", "e12", "e13", "e14"]
const formats=['Static Discos · Digital','Static Discos · 12″','Static Discos · Digital','Remix','Static Discos · CD','Filtr · Digital','Static Discos · CD','Filtro · Digital','Subterfuge · CD','Static Discos · CD','Static Discos · CD','Cocosolidc1t1 · CD','Suave Records · 2×CD']
const movies=[["Kampion \u2014 Flash", "YouTube", "https://www.youtube.com/watch?v=yDP1IJoe3eU", "m0"], ["Guevara \u2014 Sublunar", "Vimeo", "https://vimeo.com/350654528", "m1"]]
const portrait="por"
const spaceArt='spa'
const menu=['noticias','discografia','estudio','video','bio','contacto']
const labels=['Noticias|News','Discografía|Discography','Mezcla y mastering|Mix & mastering','Video','Bio','Contacto|Contact']
const records=['','', '', 'STA103','STA070','STA018','FILTRO.008','STA003']

const $=q=>document.querySelector(q),email='billyguevara@gmail.com'
const slugs=['aves-de-naha','cantera-oriente','still','ataraxia','acoxxpa','infrarrojo','invisible','afternuclearbomb']
let en=false,section='noticias',tag='',rel=-1,design=6
const T=s=>String(s).split('|')[+en]||String(s).split('|')[0]
const pre=()=>(false?'p'+design+'-':'')+(en?'en-':'es-')
const to=r=>'#'+pre()+r
const ext=u=>u==null||!urls[u]?'':' href="'+urls[u]+'" target="_blank" rel="noopener"'
const pic=(k,alt='',more='')=>'<img data-k="'+k+'" src="'+IMGS[k].s+'" width="'+IMGS[k].w+'" height="'+IMGS[k].h+'" alt="'+alt+'" '+more+'>'
const el=(u,cls,inner,more='')=>urls[u]?'<a class="'+cls+'"'+ext(u)+' '+more+'>'+inner+'</a>':'<div class="'+cls+'" '+more+'>'+inner+'</div>'
const stories=()=>news.flatMap(([m,y,items])=>items.map(([id,k,title,source])=>({id,k,y,m,title:T(title),source:T(source).replace(/^[0-9]+ · /,''),date:(id===8?'14 ':id===9?'7 ':'')+T(m)+' '+y})))
const lead={
who:'Bosque Vacío',what:'Voces del entorno|Voices of the surroundings',place:'Casa del Lago UNAM',
photo:'Foto de Mara Arteaga|Photo by Mara Arteaga',alt:'Bosque Vacío en vivo en Casa del Lago|Bosque Vacío performing at Casa del Lago',
text:'Atahualpa Espinosa conversa con Leena Lee y Guillermo Guevara sobre la escucha y las grabaciones de campo en <i>Cantera Oriente</i> y <i>Aves de Nahá</i>.|Atahualpa Espinosa talks with Leena Lee and Guillermo Guevara about listening and field recordings on <i>Cantera Oriente</i> and <i>Aves de Nahá</i>.',
go:'Leer en La Tempestad|Read in La Tempestad'}
const role='Compositor y productor musical|Composer and music producer'
const parts=['Álbumes y EPs|Albums and EPs','Remixes y colaboraciones|Remixes and collaborations']
const bio=['Guillermo Guevara es compositor y productor de música electrónica y experimental establecido en Ciudad de México. Con proyectos colaborativos (Bosque Vacío y Duopandamix) y solistas (Kampion, Videobar) ha publicado música en los sellos discográficos Static Discos (MX), Flaming Pines (UK) y Dinzu Artefacts (US), entre otros. Se ha presentado en vivo en México, Chile, España, Japón y Estados Unidos, en festivales como Mutek, Benicàssim y Tsonami Arte Sonoro.|Guillermo Guevara is a composer and producer of electronic and experimental music based in Mexico City. Through his collaborative projects (Bosque Vacío and Duopandamix) and solo projects (Kampion and Videobar), he has released music on labels including Static Discos (MX), Flaming Pines (UK) and Dinzu Artefacts (US). He has performed live in Mexico, Chile, Spain, Japan and the United States, at festivals including Mutek, Benicàssim and Tsonami Arte Sonoro.',
'Guevara es fundador de Estudios del Sonido, plataforma dedicada a la distribución y venta de instrumentos virtuales, cursos y materiales relacionados con la creación sonora.|Guevara is the founder of Estudios del Sonido, a platform dedicated to the distribution and sale of virtual instruments, courses and resources for sound creation.']
const social=[['Bandcamp','https://guevara.bandcamp.com/'],['Twitter','https://twitter.com/gmo_guevara'],['Instagram','https://www.instagram.com/gmo_guevara/']]
const discs=()=>albums.map(([y,title,artist,label,format,u],i)=>({i,y,title,artist,label:T(label),format,u,k:covers[i],cat:records[i],href:to(slugs[i]),kind:'a'}))
const guests=()=>collab.map(([y,title,artist,u],i)=>({i,y,title,artist,label:formats[i],u,k:extras[i],kind:'r'}))
const studioRows=()=>{const o=[['','Todos|All'],['mezcla','Mezcla|Mixing'],['mastering','Mastering']]
tag=''
return {options:o,rows:credits.filter(c=>tag==='mezcla'?c[2]!==master:tag==='mastering'?c[2]!==mix:true).map(([y,title,r,u])=>({y,title,role:T(r),u,mix:r!==master,mas:r!==mix,k:u===33?spaceArt:u===34?extras[13]:u===35?extras[14]:covers[albums.findIndex(a=>a[5]===u)]}))}}
const filters=()=>'<div class="filters">'+studioRows().options.map(([k,v])=>'<a '+(tag===k?'aria-current="true" ':'')+'href="'+to('estudio'+(k?'-'+k:''))+'" data-t="'+T(v)+'">'+T(v)+'</a>').join('')+'</div>'
const nav=()=>'<nav aria-label="'+T('Secciones|Sections')+'">'+menu.map((s,j)=>'<a '+(s===section?'aria-current="page" ':'')+'href="'+to(s)+'" data-t="'+T(labels[j])+'">'+T(labels[j])+'</a>').join('')+'</nav>'
const path=()=>rel>=0?slugs[rel]:section+(tag?'-'+tag:'')
const lang=()=>'<div class="lang">'+['es','en'].map(l=>'<a lang="'+l+'" '+(en===(l==='en')?'aria-current="true" ':'')+'href="#'+(false?'p'+design+'-':'')+l+'-'+path()+'" data-t="'+l.toUpperCase()+'">'+l.toUpperCase()+'</a>').join('')+'</div>'
const brand=()=>'<a class="name" href="'+to('noticias')+'">Guillermo Guevara</a>'
const sub=()=>'<p class="role">'+T(role)+'</p>'
const h1=(cls='')=>'<h1 class="'+cls+'">'+T(labels[menu.indexOf(section)])+'</h1>'
const foot=()=>'<footer>©</footer>'
const partLinks=()=>'<div class="filters">'+['albumes','remixes'].map((s,j)=>'<a '+(tag===s?'aria-current="true" ':'')+'href="'+to('discografia-'+s)+'" data-t="'+T(parts[j])+'">'+T(parts[j])+'</a>').join('')+'</div>'
const fields=i=>{const [y,,,label,format]=albums[i];return '<dl>'+[['Año|Year',y],['Sello|Label',T(label)],['Formato|Format',format],['Catálogo|Catalog',records[i]]].filter(x=>x[1]).map(([k,v])=>'<div><dt>'+T(k)+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'}
const listen=i=>{const u=albums[i][5];return '<a class="go"'+ext(u)+'>'+T(u===24?'Escuchar en Internet Archive|Listen on Internet Archive':[13,18,22].includes(u)?'Escuchar en Bandcamp|Listen on Bandcamp':'Ver en Static Discos|View on Static Discos')+'</a>'}
const around=i=>'<div class="filters"><a href="'+to('discografia')+'">'+T('Todos los discos|All releases')+'</a><a href="'+to(slugs[(i+1)%8])+'">'+T('Siguiente disco|Next release')+'</a></div>'
const contactList=()=>'<div class="contact"><button type="button" class="mail">Email</button>'+social.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+n+'</a>').join('')+'<div class="copied" role="status" aria-live="polite"></div></div>'
let timer
async function copyMail(){
const s=$('.copied');clearTimeout(timer);s.textContent='';let ok=false
try{await navigator.clipboard.writeText(email);ok=true}catch{
const f=document.createElement('textarea');f.value=email;f.readOnly=true;f.style.cssText='position:fixed;top:0;opacity:0;font-size:16px'
document.body.append(f);f.select();try{ok=document.execCommand('copy')===true}catch{}f.remove()}
if(ok){s.textContent=T('Correo copiado|Email address copied');timer=setTimeout(()=>s.textContent='',2300)}
else{s.textContent=T('Selecciona y copia el correo|Select and copy the email address');const f=document.createElement('input');f.readOnly=true;f.value=email;f.setAttribute('aria-label',T('Correo electrónico|Email address'));s.append(f);f.focus({preventScroll:true});f.select()}}
document.addEventListener('click',e=>{
if(e.target.closest('.mail'))copyMail()
const a=e.target.closest('a[href^="#"]')
if(a&&a.hash===location.hash){e.preventDefault();render()}})
const D={}
function render(){
let h=location.hash.replace(/^#\/?/,'').replace(/\//g,'-'),m
if(m=h.match(/^p([1-6])-?/)){if(false)design=+m[1];h=h.slice(m[0].length)}
en=/^en(-|$)/.test(h);h=h.replace(/^(es|en)(-|$)/,'')
rel=slugs.indexOf(h);tag=''
if(rel>=0)section='discografia'
else{const [s,...r]=h.split('-');section=menu.includes(s)?s:'noticias';tag=menu.includes(s)?r.join('-'):''}
const R=document.documentElement;R.lang=en?'en':'es';R.dataset.page=section;R.dataset.rel=rel>=0?'1':''
document.querySelectorAll('style[data-d]').forEach(s=>s.media=+s.dataset.d===design?'all':'not all')
document.title=(rel>=0?albums[rel][1]:T(labels[menu.indexOf(section)]))+' — Guillermo Guevara'
$('#app').innerHTML=D[design].page();D[design].after?.()
document.querySelectorAll('#pick a').forEach(a=>{const n=+a.dataset.n;a.href='#p'+n+'-'+(en?'en-':'es-')+path();a.toggleAttribute('aria-current',n===design)})
const at=tag&&section==='discografia'&&document.getElementById(tag)
if(at&&!D[design].filters)at.scrollIntoView();else scrollTo(0,0)}

D[6]={
page(){let b=''
const c=(s,k,u,inner,href)=>{const cl='c',st='style="--s:'+s+'"',i=pic(k,'','loading="lazy"')+'<div>'+inner+'</div>'
return href?'<a class="'+cl+'" '+st+' href="'+href+'">'+i+'</a>':el(u,cl,i,st)}
if(rel>=0){const a=albums[rel];b='<div class="g"><div class="pt">'+pic(covers[rel],a[2]+' — '+a[1],'class="w"')+'</div><div class="b6"><p>'+a[2]+'</p><h2>'+a[1]+'</h2>'+fields(rel)+listen(rel)+'</div></div>'}
else if(section==='noticias'){const S=[25,24,24,23,20,19,19,19,19,16,16,16,16,16,16]
b='<div class="f">'+stories().map((s,j)=>j?c(S[j],s.k,s.id,'<h2>'+s.title+'</h2><span class="m">'+s.source+'</span><span class="m">'+s.date+'</span>')
:el(s.id,'c w1 lead6',pic(s.k,T(lead.alt))+'<div><h2>'+lead.who+'<br>'+T(lead.what)+'</h2><span class="m">'+s.date+'</span><p>'+lead.place+'<br>'+T(lead.photo)+'</p></div><div><p>'+T(lead.text)+'</p><p>'+T(lead.go)+'</p></div>','style="--s:25"')).join('')+'</div>'}
else if(section==='discografia'){
const g=(id,n,l,S)=>'<section id="'+id+'"><h2>'+T(parts[n])+'</h2><div class="f">'+l.map((d,j)=>c(S(j),d.k,d.u,'<h3>'+d.title+'</h3><span class="m">'+d.artist+'</span><span class="m">'+d.label+(d.format?' · '+d.format:'')+'</span>'+(d.cat?'<span class="m">'+d.cat+'</span>':'')+'<span class="m">'+d.y+'</span>',d.href)).join('')+'</div></section>'
b=g('albumes',0,discs(),j=>[25,24,24,23,20,19,19,19][j])+g('remixes',1,guests(),j=>j<6?16:j<11?14:13)}
else if(section==='bio')b='<div class="g"><div class="pt">'+pic(portrait,'Guillermo Guevara','class="w"')+'</div><div class="b6">'+bio.map(x=>'<p>'+T(x)+'</p>').join('')+'</div></div>'
else if(section==='estudio'){const S=[20,19,19,19,19,16,16,16,16,16,16]
b='<div class="f">'+studioRows().rows.map((r,j)=>c(S[j],r.k,r.u,'<h2>'+r.title+'</h2><span class="m">'+r.role+'</span><span class="m">'+r.y+'</span>')).join('')+'</div>'}
else if(section==='video')b='<div class="f">'+movies.map(([n,s,u,k],j)=>'<a class="c w1" style="--s:'+(j?47:49)+'" href="'+u+'" target="_blank" rel="noopener">'+pic(k)+'<h2>'+n+'</h2><span class="m">'+s+'</span></a>').join('')+'</div>'
else b='<div class="g">'+contactList()+'</div>'
const f=rel>=0?around(rel):''
return '<div class="p6"><header class="g"><div class="who">'+brand()+sub()+'</div>'+nav()+f+lang()+'</header><main>'+h1('sr')+b+'</main>'+foot()+'</div>'}}

// Paletas [fondo, texto]. La primera es la de inicio: sale al entrar y al hacer clic en el nombre.
// Cualquier otro enlace interno elige al azar entre las demás, nunca la que está en pantalla.
const palettes=[['#0b3b40','#cdebdc'],['#dcdc7c','#000000'],['#f0892b','#000000'],['#e6b0bd','#24060f'],['#8db4e2','#000000'],['#a59bb3','#10041a'],['#a51d17','#ffdccf']]
let palette=0
document.addEventListener('click',e=>{
const link=e.target.closest('a[href^="#"]')
if(!link||e.metaKey||e.ctrlKey||e.shiftKey)return
const options=palettes.map((_,i)=>i).filter(i=>i&&i!==palette)
palette=link.matches('.name')?0:options[Math.floor(Math.random()*options.length)]
const [bg,ink]=palettes[palette],root=document.documentElement.style
root.setProperty('--bg',bg);root.setProperty('--ink',ink)
$('meta[name=theme-color]').content=bg})
onhashchange=render;render()
