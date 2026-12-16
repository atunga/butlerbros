const logos=[[12,"Blaser Swisslube","https://www.butlerbros.com/blaser"],[13,"Norton","https://shop.butlerbros.com/search/catalogue/brand/Norton%20Abrasives"],[14,"Iscar","https://shop.butlerbros.com/search/catalogue/brand/Iscar"],[15,"Emuge Franken","https://www.butlerbros.com/line-card"],[16,"MA Ford","https://shop.butlerbros.com/search/catalogue/brand/M%20A%20Ford"],[17,"Garr","https://shop.butlerbros.com/search/catalogue/brand/Garr%20Tool"],[18,"Sandvik Coromant","https://shop.butlerbros.com/search/catalogue/brand/Sandvik%20Coromant"],[19,"Harvey Tool","https://shop.butlerbros.com/search/catalogue/brand/Harvey%20Tool"],[20,"Lenox","https://shop.butlerbros.com/search/catalogue/brand/Lenox"],[21,"Starrett","https://shop.butlerbros.com/search/catalogue/brand/Starrett"],[22,"Schunk","https://shop.butlerbros.com/search/catalogue/brand/Schunk"],[23,"Weiler","https://shop.butlerbros.com/search/catalogue/brand/Weiler"],[24,"Kimberly-Clark","https://shop.butlerbros.com/search/catalogue/brand/Kimberly-Clark"],[25,"3M","https://shop.butlerbros.com/search/catalogue/brand/3M"],[26,"Helical","https://shop.butlerbros.com/search/catalogue/brand/Helical%20Solutions"],[27,"Milltronics","https://www.butlerbros.com/line-card"]]
const news=[["Is Your CNC Coolant Costing You Tool Life? 5 Things to Check","https://www.butlerbros.com/post/is-your-cnc-coolant-costing-you-tool-life-5-things-to-check"],["Before You Blame the Tool, Check Your Setup","https://www.butlerbros.com/post/before-you-blame-the-tool-check-your-setup"],["Chip Control in CNC Machining: Why Chip Evacuation Matters More Than You Think","https://www.butlerbros.com/post/chip-control-in-cnc-machining-why-chip-evacuation-matters-more-than-you-think"]]
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const asset=name=>typeof embedded==='undefined'?name:embedded[name]
const paths={
 down:'M6 9l6 6 6-6',ne:'M5 19 19 5M6 5h13v13',right:'M3 12h18m-8-8 8 8-8 8',left:'M21 12H3m8-8-8 8 8 8',close:'M5 5l14 14M5 19 19 5',menu:'M2 7h20M2 17h20',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 bag:'M4 7h16l1 14H3L4 7Zm4 1V6a4 4 0 0 1 8 0v2',pause:'M8 6h2v12H8zM14 6h2v12h-2z',play:'M7 5l11 7-11 7z',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 2v5m10-5v5M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
 people:'M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM2 20v-1a6 5 0 0 1 6-5h3a6 5 0 0 1 6 5v1 M16 5a3.3 3.3 0 0 1 0 6.5M18 14.5q4 1 4 5',
 pin:'M20 10c0 5.2-8 12-8 12s-8-6.8-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 box:'M12 2 2.8 7v10L12 22l9.2-5V7L12 2Zm0 20V12L2.8 7m9.2 5 9.2-5M7.4 4.5l9.2 5V13'}
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(['pause','play'].includes(key)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'}
$$('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
const base='https://www.butlerbros.com/', shop='https://shop.butlerbros.com/'
const products=[
 ['Metalworking','End mills, inserts and drills',6000,0],
 ['Safety & PPE','Glasses, gloves and hearing protection',854,1],
 ['Coolants & Lubricants','Cutting fluids, oils and greases',1138,2],
 ['Power Tools & MRO','Drills, grinders and maintenance tools',770,3],
 ['Abrasives','Discs, belts and finishing supplies',202,4]
].map(([n,d,id,p])=>[n,d,shop+'catalogue/group/'+id,p])
const solutions=[
 ['Managed Inventory','Replenish supplies before bins run dry.','vendor-managed-inventory',0],
 ['Industrial Vending','Put tools within reach on every shift.','vending-solutions','stock'],
 ['Custom Tooling','Design, regrind and resharpen tools.','custom-engineered-tooling','hero'],
 ['Robotics & Automation','Automate repetitive work on the line.','factory-intelligence','robot'],
 ['Stockroom Management','Bring Butler staff into your stockroom.','stockroom-management',1],
 ['Packaging','Protect parts from dock to destination.','packing-solutions',2],
 ['Machinery Sales & Service','Source, install and repair equipment.','machinery-sales-service',3]
].map(([n,d,id,p])=>[n,d,base+id,p])
const company=[['Our story','','company'],['Locations','','#locations'],['Contact us','','contact'],['Careers','','careers'],['Tool Room','','#news'],['Promotions','','promotions']].map(([n,d,id])=>[n,d,id.startsWith('#')?id:base+id])
const groups=[products,solutions,company]
const industry=[
 ['Aerospace','From roughing titanium to finishing aluminum, match the cutting tool to the material and the tolerance.',2],
 ['Food & Beverage','Keep packaging lines supplied with the right materials for each run.',5],
 ['Automotive','Bring repetitive handling and machine tending into your automation plan.',3],
 ['Medical','Find application-specific tooling for small parts and tight tolerances.',2],
 ['Firearms','Give production teams reliable access to everyday shop supplies.',0],
 ['Oil & Gas','Keep maintenance crews supplied with consumables at the point of use.',1],
 ['General Machining','Extend the useful life of cutting tools with regrinding and resharpening.',2],
 ['Power Generation','Keep critical maintenance supplies organized for planned outages.',4],
 ['Semiconductor','Track high-use supplies and control access across production areas.',1],
 ['Shipbuilding','Bring safety gear and consumables closer to crews across the yard.',1],
 ['Life Science','Set replenishment levels for the supplies your teams use every day.',0],
 ['Transport & Logistics','Match protective foam, crates and corrugated packaging to the shipment.',5]]
const branches=[['Lewiston, ME','2001 Lisbon St','04243'],['Greensboro, NC','5613 Production Court','27409'],['Huntingdon Valley, PA','1957 Pioneer Rd, Bld D','19006'],['East Syracuse, NY','6295 E Molloy Rd','13057'],['Erie, PA','3602 West 23rd St','16506']]
$('#branches').innerHTML=branches.map(([n,s,z])=>'<a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s+', '+n+' '+z)+'"><b>'+n+icon('ne')+'</b>'+s+'<br>'+z+'</a>').join('')
$('#articles').innerHTML=news.map(([n,u],i)=>'<a href="'+u+'"><div><img loading="lazy" src="'+asset('assets/'+(56+i)+'.jpg')+'" alt=""></div><h3>'+n+icon('ne')+'</h3></a>').join('')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const film=$('video'), scenes=['Precision Machining','Inventory Management','Factory Automation'], times=[0,10,16,22]
let scene=0, stopped=motion.matches, visible=true, failed=false
$('#segments').innerHTML=scenes.map((s,i)=>'<button data-scene="'+i+'" aria-label="Show '+s+'"></button>').join('')
function progress(){
 if(!failed)scene=film.currentTime<9.6?0:film.currentTime<15.6?1:2
 $('#current').textContent='0'+(scene+1)
 $('#chapter').textContent=scenes[scene]
 $$('#segments button').forEach((b,i)=>{
 let v=failed?Number(i===scene):Math.min(1,Math.max(0,(film.currentTime-times[i])/(times[i+1]-times[i])))
 b.style.setProperty('--filled',100*v+'%')
 b.setAttribute('aria-current',String(i===scene))
 })
}
function playButton(btn,on,what){btn.innerHTML=icon(on?'pause':'play');btn.setAttribute('aria-label',(on?'Pause ':'Play ')+what)}
function playback(){
 if(stopped||!visible||failed)film.pause()
 else film.play().catch(e=>{if(e.name==='NotAllowedError'){stopped=true;playback()}})
 playButton($('#pause'),!stopped,'video')
}
function fallback(){failed=true;film.hidden=true;$('#pause').hidden=true;selectScene(scene)}
function selectScene(i){
 scene=(i+3)%3
 if(failed)$('.reel').style.backgroundImage='url('+asset('assets/'+['hero','stock','robot'][scene]+'.jpg')+')'
 else film.currentTime=times[scene]
 progress()
}
// Simple local preview servers may lack byte-range support for MP4 seeking.
if(location.protocol==='http:' && ['127.0.0.1','localhost'].includes(location.hostname) && !film.src.startsWith('data:')){
 const source=film.src
 fetch(source,{method:'HEAD'}).then(async response=>{
  if(response.headers.get('accept-ranges')==='bytes')return
  const clip=await (await fetch(source)).blob()
  const at=film.currentTime
  film.src=URL.createObjectURL(clip)
  film.currentTime=at;playback()
 }).catch(()=>{})
}
film.addEventListener('error',fallback)
if(film.error)fallback()
film.ontimeupdate=progress
$('#pause').onclick=()=>{stopped=!stopped;playback()}
$('.prev').onclick=()=>selectScene(scene-1)
$('.next').onclick=()=>selectScene(scene+1)
$$('[data-scene]').forEach((b,i)=>b.onclick=()=>selectScene(i))
new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe($('.hero'))
progress()
const cards=$('#cards')
function showGroup(idx){
 $$('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(idx===i)))
 cards.innerHTML=groups[idx].map(([n,d,url,p])=>'<a href="'+url+'" class="card '+(idx?'solution':'')+'"><div class="photo"><div style="'+(idx?'background-image:url('+asset('assets/'+(typeof p==='number'?'services':p)+'.jpg')+');'+(typeof p==='number'?'background-size:200% 200%;background-position:'+p%2*100+'% '+Math.floor(p/2)*100+'%':'background-position:75% center'):'background-position:'+p%3*50+'% '+Math.floor(p/3)*100+'%')+'"></div></div><div class="caption"><h3>'+n+'</h3><p>'+d+'</p>'+icon('ne')+'</div></a>').join('')
 $('#all').href=idx?base+'solutions':shop
 $('#all').innerHTML=(idx?'View all solutions':'Shop all products')+icon('ne')
 cards.scrollTo({left:0,behavior:'instant'}); limits()
}
function limits(){$('#back').disabled=cards.scrollLeft<2;$('#forward').disabled=cards.scrollWidth-cards.clientWidth-cards.scrollLeft<3}
cards.onscroll=limits
new ResizeObserver(limits).observe(cards)
$('#back').onclick=()=>cards.scrollBy({left:-cards.firstChild.offsetWidth-20})
$('#forward').onclick=()=>cards.scrollBy({left:cards.firstChild.offsetWidth+20})
showGroup(0)
function focusIndustry(i){
 const [n,d,j]=industry[i]
 const photo=$('#industryPhoto'), img='assets/'+(i?44+i:'aero')+'.jpg'
 photo.style.backgroundImage='url('+asset(img)+')'
 const a=$('#industryLink')
 $('#focus h3').textContent=n;$('#focus p').textContent=d
 a.innerHTML=solutions[j][0]+icon('ne');a.href=solutions[j][2]
 $$('#picker button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
 if(!motion.matches)$('#focus').animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:350})
}
$('#picker').innerHTML=industry.map(([n],i)=>'<button data-industry="'+i+'">'+n+'</button>').join('')
focusIndustry(0)
const belt=$('.belt'),track=$('.track')
const marks=logos.map(([id,name,url])=>'<a href="'+url+'" aria-label="'+name+'"><img alt="'+name+'" src="'+asset('assets/'+id+'.png')+'"></a>').join('')
track.innerHTML='<div>'+marks+'</div><div aria-hidden="true">'+marks.replaceAll('<a ','<a tabindex="-1" ')+'</div>'
let brandStop=motion.matches,hover=false,onscreen=false,wait=0,offset=0,last=0
function brandButton(){playButton($('#brandPause'),!brandStop,'brand scrolling')}
brandButton()
$('#brandPause').onclick=()=>{brandStop=!brandStop;wait=0;brandButton()}
new IntersectionObserver(([e])=>onscreen=e.isIntersecting).observe(belt)
belt.onpointerenter=e=>hover=e.pointerType==='mouse'
belt.onpointerleave=()=>hover=false
for(const ev of ['touchstart','wheel','keydown','pointerdown'])belt.addEventListener(ev,()=>wait=performance.now()+4000,{passive:true})
function slide(t){
 if(onscreen&&!brandStop&&!hover&&t>wait&&!belt.matches(':focus-within')){
 offset+=Math.min(60,t-last)*.036
 if(offset>=1){belt.scrollLeft=(belt.scrollLeft+Math.floor(offset))%track.firstChild.offsetWidth;offset%=1}
 }
 last=t;requestAnimationFrame(slide)
}
requestAnimationFrame(slide)
motion.onchange=()=>{brandStop=stopped=motion.matches;playback();brandButton()}
const header=$('header'),drawer=$('#drawer'),toggle=$('.mobile'),modal=$('#modal'),content=$('#content')
function closeMenu(full=true){
 $$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'))
 drawer.hidden=true
 if(full){header.classList.remove('opened');toggle.setAttribute('aria-expanded','false');toggle.innerHTML=icon('menu')}
}
toggle.onclick=()=>{
 const open=!header.classList.contains('opened')
 closeMenu()
 header.classList.toggle('opened',open);toggle.setAttribute('aria-expanded',String(open));toggle.innerHTML=icon(open?'close':'menu')
}
$$('[data-menu]').forEach((button,i)=>{
 button.onclick=()=>{
 const open=button.getAttribute('aria-expanded')==='false'
 closeMenu(false)
 if(!open)return
 drawer.hidden=false;button.setAttribute('aria-expanded','true')
 drawer.innerHTML='<div class="wrap menuGrid">'+groups[i].map(([n,d,u])=>'<a href="'+u+'">'+n+icon('ne')+'</a>').join('')+(i<2?'<a href="#catalog" data-view="'+i+'">View all '+(i?'solutions':'products')+icon('right')+'</a>':'')+'</div>'
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu()
 if(e.key==='Tab'&&!e.shiftKey&&e.target.matches('[data-menu][aria-expanded=true]')){e.preventDefault();drawer.querySelector('a').focus()}
})
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))closeMenu()})
function sticky(){header.classList.toggle('scrolled',window.scrollY>20)}
addEventListener('scroll',sticky,{passive:true});sticky()
function openDialog(name,html){
 closeMenu();$('#title').textContent=name;content.innerHTML=html;modal.showModal()
 document.body.classList.add('locked');content.querySelector('input')?.focus()
}
modal.onclose=()=>document.body.classList.remove('locked')
modal.onclick=e=>{if(e.target===modal&&e.clientX>=0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
$('#close').onclick=()=>modal.close()
const results=[
 ...products.map(([n,d,u])=>[n,'Product',u,d]), ...solutions.map(([n,d,u],i)=>[n,'Solution',u,d+(i===0?' vmi vendor-managed inventory':'')]),
 ...logos.map(([,n,u])=>[n,'Brand',u]), ...industry.map(([n],i)=>[n,'Industry','#industries','',i]), ...company.map(([n,,u])=>[n,'Company',u])]
$('[data-search]').onclick=()=>{
 openDialog('Search Butler Bros.','<input type="search" aria-label="Search keywords" placeholder="Products, solutions, brands or industries"><div id="results"></div>')
 const q=content.querySelector('input')
 function update(){
 const term=q.value.trim().toLowerCase()
 const found=term?results.filter(([n,t,,d])=>(n+' '+t+' '+(d||'')).toLowerCase().includes(term)):results.slice(0,7)
 $('#results').innerHTML=found.map(([n,t,u,,i])=>'<a href="'+u+'" '+(i==null?'':'data-industry="'+i+'"')+'>'+n+'<small>'+t+'</small>'+icon('right')+'</a>').join('')||'<p>No matching categories. Try the full store for specific parts.</p>'
 $('#results').innerHTML+='<a href="'+shop+'">Open full store '+icon('ne')+'</a>'
 }
 q.oninput=update;q.onkeydown=e=>{if(e.key==='Enter'&&q.value.trim())$('#results a').click()};update()
}
function contact(name){
 openDialog(name,'<p>Tell the Butler Bros. team what you need. You can review the email before sending it.</p><form id="inquiry"><label>Work email<input type="email" name="email" required autocomplete="email" maxlength="120"></label><label>Company<input name="company" required maxlength="90" autocomplete="organization"></label><label>How can we help?<textarea name="details" maxlength="800" required placeholder="Part number, quantity or production challenge"></textarea></label><button class="btn">Preview email '+icon('right')+'</button></form><p>Prefer to call? <a href="tel:+18887846875">1-888-784-6875</a></p>')
 $('#inquiry').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target), body=data.get('details')+'\n\n'+data.get('company')+'\n'+data.get('email')
 const preview=document.createElement('div')
 preview.innerHTML='<b>To sales@butlerbros.com</b><pre></pre><div class="buttons"><a class="btn">Open email app '+icon('ne')+'</a><button class="lineLink">Edit</button></div><p>Nothing has been sent. This opens a draft addressed to Butler Bros.</p>'
 preview.querySelector('pre').textContent=body
 preview.querySelector('a').href='mailto:sales@butlerbros.com?subject='+encodeURIComponent(name)+'&body='+encodeURIComponent(body)
 preview.querySelector('button').onclick=()=>{preview.remove();e.target.hidden=false}
 e.target.hidden=true;e.target.after(preview)
 }
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a,button')
 if(!e.composedPath().includes(header)||link?.matches('a'))closeMenu()
 if(!link)return
 const {view,industry,contact:purpose}=link.dataset
 if(view!=null)showGroup(+view)
 if(industry!=null)focusIndustry(+industry)
 if(purpose)contact(purpose)
 if(link.closest('#results'))modal.close()
})
$('#newsletter').onsubmit=e=>{e.preventDefault();e.target.reset();e.target.nextElementSibling.textContent='Signup preview complete. No address was saved.'}
