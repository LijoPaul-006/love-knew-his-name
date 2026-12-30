const people=[
['Joe',1,'He can spend hours editing a few seconds of somebody else’s happiness. Ask him what he wants for himself and he’ll need a minute.'],
['Jade',10,'Clara’s sister has an eye for the little moments Joe nearly cuts from a film. She notices the things he leaves out of his own story, too.'],
['Jiya',7,'Joe’s college best friend dreams of working in radio. She calls with ridiculous questions and sometimes, at 8:45, just wants to hear the sounds of dinner at his house.'],
['Shibu',1,'The voice on the other end at 6:43 a.m. He knows exactly how to get Joe downstairs, even on the first morning of vacation.'],
['Dev',6,'Give Dev a torch and an office chair and he’ll find a way to put on a show. Later, he takes a chance on a film business with Joe and Shibu.'],
['Rhea',6,'She loves designing clothes. By the time the others catch up with her plans for the stage, she’s already talked Joe into acting.'],
['Irfan',6,'A second-year visual communication student with an eye for photographs and an appetite for an unplanned trip.'],
['Nikhil',6,'He can make a convincing case for travelling across town for breakfast. He and Joe can also lose months solving one problem with photographs.'],
['Tess',6,'She volunteers to help Dev. Three hours later she’s running practically everything. She’s just as comfortable helping Amma in the kitchen.']]
const portrait=i=>'<span class=portrait style="--x:'+i%3*50+'%;--y:'+Math.floor(i/3)*50+'%"></span>'
cast.innerHTML=people.map(([n],i)=>'<button onclick="profile('+i+')">'+portrait(i)+'<span class=caption>'+n+'</span></button>').join('')
function show(t){panel.innerHTML=t;panel.querySelector("h2").id="dialogTitle";pop.showModal();pop.scrollTop=0}
function profile(i){let [n,c,d]=people[i];show(portrait(i)+'<h2>'+n+'</h2><p>'+d+'</p><button class="primary pill" onclick="read('+c+')">Read '+book[c][1]+' →</button>')}
function contents(){show('<h2>Chapters</h2>'+book.map(([l,h],i)=>'<button class=entry onclick="read('+i+')"><small>'+l+'</small>'+h+'</button>').join(''))}
function get(k,d){try{return JSON.parse(localStorage.getItem('643-'+k))??d}catch{return d}}
function set(k,v){try{localStorage.setItem('643-'+k,JSON.stringify(v))}catch{}}
let last=get('last',{c:0,y:0}),saved=get('marks',{}),size=get('size',20)
if(get('last'))start.textContent='Resume reading'
reader.classList.toggle('dark',get('dark',false))
function theme(){set('dark',reader.classList.toggle('dark'))}
function resize(delta){const y=last.y,anchor=delta?capture():last.place;size=Math.min(32,Math.max(15,size+delta));set('size',size);story.style.fontSize=size+'px';restore(anchor,y);track();bar.children[2].disabled=size<=15;bar.children[3].disabled=size>=32}
function marks(){show('<h2>Bookmarks</h2>'+(Object.keys(saved).map(i=>'<div class=row><button class=entry onclick="read('+i+',saved['+i+'],places['+i+'])">'+book[i][1]+' · '+Math.round(saved[i]*100)+'%</button><button aria-label="Remove bookmark" onclick="delete places['+i+'];set(&quot;places&quot;,places);delete saved['+i+'];set(\'marks\',saved);marks()">×</button></div>').join('')||'<p>Tap Save while reading to bookmark your place in a chapter on this device.</p>'))}
function saveMark(){track();places[last.c]=last.place;set("places",places);saved[last.c]=last.y;set('marks',saved);saveBtn.textContent='Saved ✓'}
let returnTo,places=get('places',{})
const bar=reader.querySelector('.bar')
function capture(){
 if(pages.scrollTop<2||reader.hidden)return null
 if(pages.scrollTop+pages.clientHeight>=pages.scrollHeight-2)return {end:true}
 const top=bar.getBoundingClientRect().bottom+6
 const list=story.querySelectorAll('p')
 let lo=0,hi=list.length
 while(lo<hi){let mid=(lo+hi)>>1;if(list[mid].getBoundingClientRect().bottom<top)lo=mid+1;else hi=mid}
 if(!list[lo])return null
 const r=list[lo].getBoundingClientRect()
 return {i:lo,delta:(top-r.top)/r.height}
}
function restore(place,y){
 const el=place&&story.querySelectorAll('p')[place.i]
 if(el){const r=el.getBoundingClientRect();pages.scrollTop=pages.scrollTop+r.top+r.height*place.delta-bar.getBoundingClientRect().bottom-6}
 else pages.scrollTop=(place?.end?1:y)*(pages.scrollHeight-pages.clientHeight)
}
function home(){if(reader.hidden)return;track();reader.hidden=true;landing.inert=false;returnTo?.focus({preventScroll:true});document.body.style.overflow=''}
function track(){if(reader.hidden)return;last.y=pages.scrollTop/Math.max(1,pages.scrollHeight-pages.clientHeight);last.place=capture();set('last',last);meter.style.width=last.y*100+'%';const mark=places[last.c];saveBtn.textContent=(saved[last.c]!=null&&(Math.abs(saved[last.c]-last.y)<.001||(mark?.i!=null&&mark.i===last.place?.i&&Math.abs(mark.delta-last.place.delta)<.04)))?'Saved ✓':'Save'}
pages.onscroll=track
function read(c,y=0,place=null){
pop.close();if(reader.hidden)returnTo=document.activeElement;landing.inert=true;reader.hidden=false;document.body.style.overflow='hidden';start.textContent='Resume reading'
let [l,h,a]=book[c];story.innerHTML='<center>'+l+'</center><h2>'+h+'</h2>'+a.map(t=>'<p>'+t.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p>').join('')+(c===26?'<hr><h3>One last ticket</h3><p>What would you like to do one more time before everybody gets busy?</p>'+['My wish','Who I’d take','The day we’ll go'].map((t,i)=>'<label>'+t+'<input oninput="set('+i+',this.value)"></label>').join('')+'<small>Saved on this device</small>':'')+'<div class=row>'+(c?'<button onclick="read('+(c-1)+')">← Previous</button>':'')+(c===26?'<button onclick="home()">Finish ✓</button>':'<button onclick="read('+(c+1)+')">'+book[c+1][0]+' →</button>')+'</div>'
story.querySelectorAll('input').forEach((x,i)=>x.value=get(i,''))
last={c,y,place};pages.focus({preventScroll:true});resize(0);track()
}
document.onkeydown=e=>{if(!pop.open&&e.key==='Escape')home()}
pop.addEventListener('click',event=>{
 if(event.target!==pop)return
 const r=pop.getBoundingClientRect()
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)pop.close()
})

function arrows(){
 const buttons=document.querySelectorAll('#people .circle')
 buttons[0].disabled=cast.scrollLeft<2
 buttons[1].disabled=cast.scrollLeft+cast.clientWidth>=cast.scrollWidth-2
}
cast.addEventListener('scroll',arrows,{passive:true})
window.addEventListener('resize',()=>{arrows();if(!reader.hidden)restore(last.place,last.y)})
arrows()
