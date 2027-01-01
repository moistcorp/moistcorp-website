const contacts = {
 Instagram:'https://instagram.com/moist.corp', LinkedIn:'https://linkedin.com/company/moist-corp',
 WhatsApp:'https://wa.me/919971510083', 'info@moistcorp.com':'mailto:info@moistcorp.com'
};
const linkTo = key => '<a href="'+contacts[key]+'" '+(key.includes('@')?'':'target="_blank" rel="noopener"')+'>'+key+'</a>';
const sampleSizes={tshirt:'1919/2400',hoodie:'1280/1230',sweatshirt:'720/960'};
const photoNames={
 'oc-detail':'Raised twill strips just below the front pocket on the Contour Flow Pants',
 'oc-front':'Front view of the black Contour Flow Pants with curved strips crossing down both legs',
 'oc-back':'Back view showing the curves running from the patch pockets to the hems',
 'ak-swatches':'Red and white fabric swatches beside a pair of tailoring shears',
 'ak-white':'Green and blue screen print on a white Alienkind T-shirt',
 'ak-red':'Folded red T-shirt with a white chest print and black neck label',
 'ak-mint':'Packed black Alienkind T-shirt with mint graphics',
 'ak-yellow':'Black Alienkind T-shirt with yellow print in clear packaging',
 'ak-store':'Red ceiling and illuminated spacecraft artwork inside the Alienkind store',
 'ak-display':'Black and cobalt blue graphic T-shirts made by Moist Corp on display at Alienkind',
 'gt-cord':'Black drawcord and metal eyelets on Grantiro daisy sweatpants',
 'gt-tape':'Checking the length of a daisy sweatpant leg with a green tape measure',
 'gt-waist':'Rows of stitching on the gathered waistband',
 'gt-pocket':'Side pocket and white daisy on black fabric',
 'fb-front':'White Farborn chest print on a charcoal sleeveless panel',
 'fb-print':'White Farborn lettering on a charcoal back panel',
 'fb-chest':'Ribbed neckline and small white Farborn chest graphic',
 'fb-back':'Farborn athlete graphic across the back of a black sleeveless top',
 p1545:'Black panels printed with yellow and white rings along the print table',
 p0932:'Checking the shoulder width of a red sample with a green tape measure',
 p1313:'Two mint and silver prints side by side on black panels',
 p1510:'Mint helmet emblem and ink detail on folded black fabric',
 p1458:'Six printed neck labels from XS to XXL',
 p1433:'Black and red swing tags beside the fabric labels',
 pring:'Yellow and silver rings on a finished black T-shirt',
 p0886:'Cobalt blue T-shirt with white chest graphics on the workbench',
 tshirt:'Washed teal T-shirt hanging from the screen racks', hoodie:'Sand-coloured utility hoodie with patch pockets', sweatshirt:'Olive crewneck sweatshirt on a wooden hanger',
 'screens-outside':'Rows of mesh printing screens outside the workshop',
 'screen-racks':'Screen printing frames stored beneath a ventilation duct',
 'print-frames':'Skull artwork on a mesh screen in the frame rack',
 sewing:'A machinist stitching a blue Octoloom garment',
 f1:'Glass-fronted factory entrance in Noida', f2:'Alienkind T-shirt panels on the table', f4:'Yellow graphic T-shirt draped across a rail', f5:'Garment panels on long printing tables', f6:'Screen printing press on the factory floor',
 a0:'Back of the cobalt blue Alienkind T-shirt', a1:'Blue and silver artwork printed on black', a2:'Green artwork printed on black', a3:'The screen print on cobalt French terry', a4:'A close look at the ink on black fabric',
 g0:'Front of the Grantiro daisy pants', g1:'Embroidered daisies along the side of the pants'
};
const src=k=>k.startsWith('oc-')?original(k):'/studio/small/'+k+'.webp';
const original=k=>'/studio/photos/'+k+(/^f[0-9]+$/.test(k)||k in sampleSizes?'.jpg':'.webp');
const photoSizes={
 'screens-outside':'9/16','screen-racks':'9/16','print-frames':'9/16',sewing:'1/1',
 'oc-front':'4/5',
 'ak-swatches':'9/16','ak-red':'4/3','ak-mint':'4/3','ak-yellow':'4/3',
 'gt-waist':'4/3','fb-chest':'8/5',pring:'9/16',p1458:'1926/2048',
 a0:'2/3',a1:'4/5',a2:'4/5',a3:'4/5',a4:'4/5',f5:'4/5',g0:'1792/2400',g1:'1792/2400'
};
const clientOrder=['alienkind','grantiro','farborn','octoloom'];
const projects={
 samples:{title:'Samples',photos:Object.keys(sampleSizes)},
 alienkind:{
  title:'Alienkind',sub:'Screen-printed T-shirts',detail:'6 designs · 4&nbsp;colours · 260&nbsp;GSM French terry · 100%&nbsp;cotton',
  cover:['a0','ak-white'],
  photos:['p1545','ak-white','ak-swatches','p0932','p1313','p1510','f2','p1458',
          'p1433','pring','a1','a4','a2','p0886','a3','a0','ak-red','ak-mint','ak-yellow',
          'ak-store','ak-display']
 },
 grantiro:{
  title:'Grantiro',sub:'Daisy sweatpants',detail:'100-piece production run',
  cover:['g0','gt-tape'],
  photos:['gt-tape','gt-cord','gt-waist','gt-pocket','g0','g1']
 },
 farborn:{
  title:'Farborn',sub:'Sleeveless tops',
  cover:['fb-back','fb-chest'],
  photos:['fb-back','fb-chest','fb-front','fb-print']
 },
 octoloom:{
  title:'Octoloom',sub:'Contour Flow Pants',detail:'Garment-dyed cotton twill',
  cover:['oc-front','oc-detail'],
  photos:['oc-detail','oc-front','oc-back']
 },
 factory:{title:'Our factories',sub:'Q5, K320 and E121 &nbsp; · &nbsp; Noida, India',photos:['f1','f6','screens-outside','screen-racks','print-frames','f5','f2','f4','sewing']}
};
const $=s=>document.querySelector(s);
const nav={work:'Work',factory:'Factories',about:'About',contact:'Contact'};
const hand=handwriting;
const homeTitle=document.title;
// Use the same anonymous referral categories and privacy choices as the catalogue.
if (location.pathname==='/' && navigator.doNotTrack!=='1' && !navigator.globalPrivacyControl && navigator.sendBeacon) {
 const host=document.referrer ? new URL(document.referrer).hostname : '';
 const domains={'chatgpt.com':'chatgpt','chat.openai.com':'chatgpt','perplexity.ai':'perplexity','claude.ai':'claude','gemini.google.com':'gemini','bing.com':'bing','google.com':'google','google.co.in':'google','google.co.uk':'google'};
 const match=Object.keys(domains).find(d=>host===d||host.endsWith('.'+d));
 const source=match?domains[match]:host?'other':'direct';
 navigator.sendBeacon('/api/metrics',JSON.stringify({event:'view',path:'/',source}));
}
document.body.insertAdjacentHTML('afterbegin',stitches());
$('header').innerHTML='<a class="name" href="#/" aria-label="Moist Corp home">'+hand('Moist Corp',1.33,4)+'</a><div class="social">'+linkTo('Instagram')+linkTo('LinkedIn')+'</div><nav aria-label="Main">'+Object.entries(nav).map(([id,text])=>'<a href="#/'+id+'">'+text+'</a>').join('')+'</nav>';
$('footer').innerHTML='<a href="#/">Moist Corp</a><div>'+linkTo('Instagram')+' '+linkTo('LinkedIn')+'</div>'+linkTo('info@moistcorp.com');
const items=[
 // name, left, top, width, angle, target
 ['tones',4,11,11,-17,'factory'],
 ['f5',16,7,27,-6,'factory'],
 ['swatch',40,16,20,-12,'factory'],
 ['pattern',64,5,28,-16,'work'],
 ['a0',43,0,18,12,'work/alienkind'],
 ['thread',22,0,14,-12,'factory'],
 ['g0',72,25,17,11,'work/grantiro'],
 ['pass',35,23,23,-9,'factory'],
 ['tape',11,25,19,9,'about'],
 ['scissors',79,13,19,-12,'work'],
 ['p0932',51,31,19,7,'work/alienkind']
];
const cells={swatch:[0,0,'Blue fabric swatch'],pattern:[2,1,'Pattern for a T-shirt'],thread:[0,1,'Red thread'],tape:[1,1,'Measuring tape'],scissors:[2,0,'Tailoring scissors']};
// A punched swing ticket. The red loop hangs outside the card's drag area.
function factoryPass(){
 return `<svg class="passArt" viewBox="0 0 350 152" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="stock" x2="1" y2=".45">
   <stop stop-color="#d9b778"/><stop offset=".12" stop-color="#f7dfa7"/><stop offset=".72" stop-color="#f0d69c"/><stop offset="1" stop-color="#eaca89"/>
  </linearGradient>
  <radialGradient id="ring" cx=".41" cy=".34" r=".66"><stop stop-color="#e9b759"/><stop offset=".43" stop-color="#ecc772"/><stop offset=".68" stop-color="#795023"/><stop offset=".78" stop-color="#e6ba69"/><stop offset=".94" stop-color="#c79342"/><stop offset="1" stop-color="#714020"/></radialGradient>
  <filter id="fibres"><feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" stitchTiles="stitch"/></filter>
  <path id="ticket" fill-rule="evenodd" d="M34 1L348 0 349 150 35 151 1 118 0 34Z M40 76a7 7 0 1 0-14 0 7 7 0 1 0 14 0"/>
  <clipPath id="ticketEdge"><use href="#ticket" clip-rule="evenodd"/></clipPath>
  <path id="cord" d="M33 76C-13 90-46 82-88 53C-136 20-101-24-66 10S-31 65 34 78"/>
 </defs>
 <use href="#ticket" fill="url(#stock)" stroke="#b79458" stroke-width=".85"/>
 <circle cx="33" cy="76" r="17" fill="#925623" opacity=".6"/>
 <circle cx="33" cy="76" r="10.5" fill="url(#ring)"/><circle cx="33" cy="76" r="6.6" fill="#422518"/>
 <path d="M58 12v128" stroke="#8b5c37" stroke-dasharray="4 4" stroke-width="1.2"/>
 <g transform="translate(72 0) rotate(-.2 130 75)" fill="#272018">
  <text x="1" y="33" font-family="Courier New,monospace" font-weight="bold" font-size="18" letter-spacing="1.8" textLength="257" lengthAdjust="spacingAndGlyphs">MOIST CORP  /  NOIDA</text>
  <path d="M0 45H259M0 104H259" stroke="#413224" stroke-width="1.6"/>
  <text x="-1" y="91" font-family="Arial, sans-serif" font-weight="900" font-size="46" stroke="#272018" stroke-width="1.3" textLength="259" lengthAdjust="spacingAndGlyphs">FACTORY PASS</text>
  <text x="1" y="134" font-weight="bold" font-family="Courier New,monospace" font-size="23" textLength="208" lengthAdjust="spacingAndGlyphs">Q5 · K320 · E121</text>
  <g transform="translate(244 123) rotate(11)" stroke="#b9271b" stroke-width="2.4" fill="none">
   <path d="M-19 1C-19-25 17-25 18-2S-18 24-19 0Z" />
   <path fill="#b9271b" stroke-width=".5" d="M1-14Q-15 2-6 9C2 15 14 6 6-5Z"/>
   <path stroke="#f6dca2" stroke-linecap="round" d="M-4 4q-2-2 2-8"/>
  </g>
 </g>
 <g clip-path="url(#ticketEdge)" style="mix-blend-mode:multiply"><rect width="350" height="152" opacity=".42" filter="url(#fibres)"/></g>
 <g fill="none" stroke-linecap="round">
  <use href="#cord" stroke="#76100d" stroke-width="4.2"/>
  <use href="#cord" stroke="#d62620" stroke-width="3.2"/>
  <use href="#cord" stroke="#ff8c7e" stroke-width="1.1" stroke-dasharray=".7 3"/>
  <path d="M14 72q-6 6-2 10M10 71q-6 5-2 11M6 70q-6 5-2 12" stroke="#a90f16" stroke-width="4"/>
  <path d="M13 72l-2 8M9 72l-2 8M5 71l-2 8" stroke="#f55140" stroke-width="1.7"/>
 </g></svg>`;
}

function object(id){
 if(id==='pass')return factoryPass();
 if(id==='tones')return '<span class="shades" aria-hidden="true">'+['#07532a','#078541','#15a44e','#55b66c','#86d396','#b2e6b5','#d4eed2'].map((c,i)=>'<i style="background:'+c+'"><small>G–0'+(i+1)+'</small></i>').join('')+'<b>GREEN</b></span>';
 if(cells[id]){
   const [x,y]=cells[id];
   return '<span aria-hidden="true" class="cut" style="background-position:'+x*50+'% '+y*100+'%"></span>';
 }
 return '<img draggable="false" alt="'+photoNames[id]+'" src="'+src(id)+'">'+(id==='a0'?'<span class="mask"></span>':'');
}
function tabletop(){
 return items.map(([id,x,y,w,r,target])=>{
 let label=id==='pass'?'Moist Corp factory pass for Q5, K320 and E121':cells[id]?.[2]||photoNames[id]||'Colour card';
 return '<a class="piece '+id+'" draggable="false" aria-label="'+label+' – open '+target.split('/').pop()+'" href="#/'+target+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--r:'+r+'deg">'+object(id)+'</a>'
 }).join('');
}
// Use a fixed seed so the little variations in the stitches stay put on re-render.
function labelThread(index){
 let seed=97+index*43;
 const vary=()=> (seed=seed*16807%2147483647)/2147483647-.5;
 let stitches='',holes='';
 function run(x,y,dx,dy,count){
  for(let n=0;n<count;n++){
   const a=x+(dx*n)+vary()*2, b=y+(dy*n)+vary()*2;
   const k=.66+vary()*.16,c=a+dx*k+vary(),d=b+dy*k+vary();
   const point=(x,y)=>x.toFixed(1)+' '+y.toFixed(1);
   stitches+='M'+point(a,b)+'Q'+point((a+c)/2+vary()*1.25,(b+d)/2+vary()*1.25)+' '+point(c,d);
   holes+='M'+point(a,b)+'h.1M'+point(c,d)+'h.1';
  }
 }
 run(11,10,13,0,17);
 run(230,12,0,13,9);
 run(229,129,-13,0,17);
 run(10,127,0,-13,9);
 const end=['M11 129q-5 7 -15 5t-14 3','M228 10q6 -6 13 -3','M229 128c13 4 10 13 22 10','M10 10Q6 7 3 8'][index];
 return '<svg aria-hidden="true" class="threadline" viewBox="0 0 240 140" fill="none" stroke-linecap="round"><path stroke="#65482d" stroke-opacity=".42" stroke-width="2.5" d="'+holes+'"/><path stroke="#c63138" stroke-width="1.35" d="'+stitches+end+'"/></svg>';
}
function brandLabels(){
 return '<section class="brandLabels" aria-labelledby="brandHeading"><h2 id="brandHeading">'+hand('Brands we’ve worked with',1.4,2.6)+'</h2><div class="labelRow">'+clientOrder.map((id,i)=>{
  const name=projects[id].title;
  return '<a class="brandTag '+id+'Tag" href="#/work/'+id+'" aria-label="View '+name+' project"><img src="/'+id+'-trust.png" loading="lazy" alt="'+name+'">'+
    (id==='farborn'?'<span aria-hidden="true">FARBORN</span>':'')+labelThread(i)+'</a>';
 }).join('')+'</div></section>';
}
function contourNotes(){
 return '<article class="contourNotes"><h2>'+hand('One curve at a time',1.4,2.4)+'</h2>'+
  '<p>Look just below the front pocket. Each raised line is a separate strip of heavyweight cotton twill.</p>'+
  '<p>Making the pattern was the hardest part. The curves run side by side, cross at the knee and loop back near the hem. We cut each strip separately and stitched it onto the trousers, following its own path down the leg.</p>'+
  '<p>Once every strip was in place, we sent the trousers for garment dyeing. A finished pair weighs about 1.2&nbsp;kg.</p></article>';
}
function home(){
 return '<section class="intro"><h1 class="note">'+
 ['We make clothes for brands.','From the first sample to the','final stitch, right here in','Noida, India.'].map(t=>hand(t,1.28,2.75)).join('')+
 '</h1><div class="prompt"><a class="ink-link" href="#/work">'+hand('View our work',1.75)+'</a><p>'+hand('Move things around',1.1,2.4)+'</p></div></section>'+
 '<section class="table" aria-label="On the cutting table. Drag objects to move them or select one to explore.">'+tabletop()+'</section>'+
 '<div class="below"><a href="#/work" class="ink-link">'+hand('All client work',1.45)+'</a><button class="reset">Reset table</button></div>'+brandLabels();
}
function work(){
 return '<section class="title"><h1>'+hand('Client work')+'</h1></section><section class="work">'+clientOrder.map(key=>{
  const p=projects[key];
  return '<a class="project" href="#/work/'+key+'"><div class="caption"><h2>'+p.title+'</h2><span>'+p.sub+'</span></div><div class="cover">'+p.cover.map(k=>'<img src="'+src(k)+'" alt="'+photoNames[k]+'">').join('')+'</div></a>';
 }).join('')+'</section><section class="samples"><h2>'+hand('Samples')+'</h2><div class="samplePhotos">'+projects.samples.photos.map((k,i)=>
  '<button class="photo" data-index="'+i+'" aria-label="Enlarge photo – '+photoNames[k]+'"><img loading="lazy" style="aspect-ratio:'+sampleSizes[k]+'" src="'+src(k)+'" alt="'+photoNames[k]+'"></button>'
 ).join('')+'</div></section>';
}
function alienkindNotes(){
 const notes=[
  ['The first samples','Alienkind was getting ready to launch its first streetwear collection. Over nearly three months, we made around seven to ten samples. We helped the team choose fabric and settle on the fit and sizing, then revised the artwork and stitching.'],
  ['A week lost','Alienkind had approved the lab dips, the small dyed swatches used to check colour. Then the mill shut down after we placed the order. We lost roughly a week. We already had two other mills lined up, so we moved the order to the second mill and secured a priority dyeing slot.'],
  ['Black, twice','The four shades were Jet Black, Stalactite, Red and Blue. The first black lacked depth. Choosing a shade from a small swatch can be tricky on a first collection. We had the fabric dyed again at our expense. All four colours arrived within 20 days. We usually allow a month and a week for fabric.'],
  ['The shoot was booked','We made the pre-production (PP) samples in 72 hours and sent them to Alienkind’s Bengaluru headquarters. We usually allow 10 days to make them. A courier delay meant the samples arrived on the day of the shoot. The team moved the shoot back one day. The models wore those very samples.'],
  ['The clock starts','Once Alienkind approved the PP samples, we started production while the team was still finalising the neck labels. Our suppliers got us the labels in 48 hours. We’d normally allow at least seven working days.'],
  ['The last shipment','We started shipping within seven days of approval and sent the last pieces out by day 14. We replaced pieces that failed our quality checks and helped with SKU barcode labelling. Alienkind accepted the full shipment.']
 ];
 return '<article class="runNotes" aria-label="Alienkind production notes">'+
  '<p class="outcome">We shipped over 2,000 T-shirts within 14 days of pre-production sample approval.</p>'+
  '<p class="baseline">For a run this size, we usually plan for 25 days of production, depending on capacity. Outsourced screen printing alone can take at least 10 days.</p>'+
  '<details><summary><span class="ink-link">'+hand('Production notes',1.45)+'</span></summary>'+
  '<div class="entries">'+notes.map(([heading,copy])=>'<section><h2>'+hand(heading,1.4,2.4)+'</h2><p>'+copy+'</p></section>').join('')+'</div></details></article>';
}
function gallery(key){
 const notes=key==='alienkind'?alienkindNotes():'';
 const p=projects[key], factory=key==='factory', next=clientOrder[(clientOrder.indexOf(key)+1)%clientOrder.length];
 return '<section class="title'+(notes?' with-notes':'')+'">'+(factory?'':'<a class="back" href="#/work">All work</a>')+'<h1>'+hand(p.title)+'</h1><p>'+p.sub+(p.detail?' &nbsp; · &nbsp; '+p.detail:'')+'</p></section>'+notes+'<section class="gallery '+key+'">'+p.photos.map((k,i)=>(key==='octoloom'&&i===1?contourNotes():'')+'<button class="photo" data-index="'+i+'" aria-label="Enlarge photo – '+photoNames[k]+'"><img '+(i>1?'loading="lazy"':'')+' style="aspect-ratio:'+ (photoSizes[k]||'3/4') +'" src="'+src(k)+'" alt="'+photoNames[k]+'"></button>').join('')+'</section><div class="next">'+(factory?'<a href="/capabilities">Manufacturing services</a><a href="#/work">Client work</a>':'<a href="#/work">All work</a><a class="ink-link" href="/case-studies/'+key+'">Read case study</a><a href="#/work/'+next+'">Next project &nbsp;·&nbsp; '+projects[next].title+'</a>')+'</div>';
}
function about(){
 return '<section class="split"><div class="paper"><h1>'+hand('About us')+'</h1><p>We’re Moist Corp. We make clothes in three factories in Noida, India. We call them Q5, K320 and E121.</p><p>We help brands choose fabrics, develop samples and produce garments. We handle cutting, stitching, printing, embroidery and the final checks before packing.</p><a class="ink-link" href="#/contact">'+hand('Get in touch',1.55)+'</a></div><a class="portrait" href="#/factory" aria-label="See our factories"><img src="'+src('f6')+'" alt="'+photoNames.f6+'"><span class="mask"></span></a></section>';
}
function contact(){
 return '<section class="split contact"><div class="paper"><h1>'+hand('Get in touch')+'</h1><p>Send us a sketch, a reference photo or a sample you’d like to make.</p><div class="address">'+linkTo('info@moistcorp.com')+linkTo('WhatsApp')+linkTo('Instagram')+'</div><p>Noida, Uttar Pradesh, India</p></div><div class="contact-art">'+object('pattern')+'<a class="contactPass" href="#/factory" aria-label="View our factories">'+factoryPass()+'</a>'+'</div></section>';
}
function dragSetup(){
 const table=$('.table');
 let top=15;
 for(const el of table.children){
  let ptr=null,moved=false,tx=0,ty=0;
  // Let a vertical swipe scroll, but keep a sideways drag or a held object on the table.
  el.addEventListener('touchmove',e=>{
   if(!ptr||e.touches.length!==1||!e.cancelable)return;
   if(!ptr.gesture){
    const t=e.touches[0], horizontal=Math.abs(t.clientX-ptr.x)>Math.abs(t.clientY-ptr.y);
    ptr.gesture=horizontal||performance.now()-ptr.time>170?'drag':'scroll';
   }
   if(ptr.gesture==='drag')e.preventDefault();
  },{passive:false});
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   moved=false;ptr={time:performance.now(),id:e.pointerId,x:e.clientX,y:e.clientY,oldX:tx,oldY:ty,b:el.getBoundingClientRect(),area:table.getBoundingClientRect()};
   el.setPointerCapture(e.pointerId);
  };
  el.onpointermove=e=>{
   if(!ptr||e.pointerId!==ptr.id)return;
   const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;
   if(e.pointerType==='touch'&&(ptr.gesture==='scroll'||(!ptr.gesture&&Math.abs(dy)>Math.abs(dx)&&performance.now()-ptr.time<170)))return;
   if(!moved&&Math.hypot(dx,dy)<6)return;
   if(!moved){el.style.zIndex=++top;el.classList.add('moving');moved=true}
   const {b,area,oldX,oldY}=ptr;
   tx=oldX+Math.max(area.left-b.left,Math.min(dx,area.right-b.right));
   ty=oldY+Math.max(area.top-b.top-16,Math.min(dy,area.bottom-b.bottom));
   el.style.translate=tx+'px '+ty+'px';
  };
  el.onlostpointercapture=()=>{ptr=null;el.classList.remove('moving')};
  el.onclick=e=>{if(moved&&e.detail){e.preventDefault();moved=false}};
 }
 $('.reset').onclick=()=>{table.innerHTML=tabletop();dragSetup()};
}
let album,current;
const viewer=$('#viewer');
function showImage(index){
 current=(index+album.photos.length)%album.photos.length;
 let id=album.photos[current];
 $('#fullPhoto').src=src(id);
 const big=new Image();big.onload=()=>{if(viewer.open && album.photos[current]===id)$('#fullPhoto').src=big.src};big.src=original(id);$('#fullPhoto').alt=photoNames[id];
 $('#series').textContent=album.title;
 $('#progress').textContent=(current+1)+' / '+album.photos.length;
}
$('#prevPhoto').onclick=()=>showImage(current-1);
$('#nextPhoto').onclick=()=>showImage(current+1);
$('#closePhoto').onclick=()=>viewer.close();
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')showImage(current-1);if(e.key==='ArrowRight')showImage(current+1)};
viewer.onclick=e=>{if(e.target.classList.contains('full')||e.target===viewer)viewer.close()};
let swipe;
$('.full').ontouchstart=e=>{swipe=e.touches.length===1?e.touches[0].clientX:null};
$('.full').ontouchend=e=>{if(swipe===null)return;const d=swipe-e.changedTouches[0].clientX;if(Math.abs(d)>48)showImage(current+Math.sign(d));swipe=null};
function render(){
 const [page,id]=location.hash.slice(2).split('/');
 const key=page==='factory'?'factory':page==='work'&&clientOrder.includes(id)?id:'';
 const title=projects[key]?.title||nav[page];
 viewer.close();
 document.title=title?title+' — Moist Corp':homeTitle;
 const sourcing=$('#sourcing');
 if(sourcing)sourcing.hidden=Boolean(title);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#/'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const main=$('main');
 main.innerHTML=key?gallery(key):page==='work'?work():page==='about'?about():page==='contact'?contact():home();
 if($('.table'))dragSetup();
 for(const btn of document.querySelectorAll('.photo')) btn.onclick=()=>{album=projects[key||'samples'];showImage(Number(btn.dataset.index));viewer.showModal()};
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
