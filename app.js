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
function show(t){panel.innerHTML=t;pop.showModal();pop.scrollTop=0}
function profile(i){let [n,c,d]=people[i];show(portrait(i)+'<h2>'+n+'</h2><p>'+d+'</p><button class="primary pill" onclick="read('+c+')">Read '+book[c][1]+' →</button>')}
function contents(){show('<h2>Chapters</h2>'+book.map(([l,h],i)=>'<button class=entry onclick="read('+i+')"><small>'+l+'</small>'+h+'</button>').join(''))}
function get(k,d){try{return JSON.parse(localStorage.getItem('643-'+k))??d}catch{return d}}
function set(k,v){try{localStorage.setItem('643-'+k,JSON.stringify(v))}catch{}}
let last=get('last',{c:0,y:0}),saved=get('marks',{}),size=get('size',20)
if(get('last'))start.textContent='Resume reading'
reader.classList.toggle('dark',get('dark',false))
function theme(){set('dark',reader.classList.toggle('dark'))}
function resize(delta){const y=last.y;size=Math.min(32,Math.max(15,size+delta));set('size',size);story.style.fontSize=size+'px';reader.scrollTop=y*(reader.scrollHeight-reader.clientHeight)}
function marks(){show('<h2>Bookmarks</h2>'+(Object.keys(saved).map(i=>'<div class=row><button class=entry onclick="read('+i+',saved['+i+'])">'+book[i][1]+' · '+Math.round(saved[i]*100)+'%</button><button aria-label="Remove bookmark" onclick="delete saved['+i+'];set(\'marks\',saved);marks()">×</button></div>').join('')||'<p>Tap Save while reading to bookmark your place in a chapter on this device.</p>'))}
function saveMark(){saved[last.c]=last.y;set('marks',saved);saveBtn.textContent='Saved ✓'}
function home(){reader.hidden=true;document.body.style.overflow=''}
function track(){if(reader.hidden)return;last.y=reader.scrollTop/Math.max(1,reader.scrollHeight-reader.clientHeight);set('last',last);meter.style.width=last.y*100+'%';saveBtn.textContent=Math.abs(saved[last.c]-last.y)<.001?'Saved ✓':'Save'}
reader.onscroll=track
function read(c,y=0){
pop.close();reader.hidden=false;document.body.style.overflow='hidden';start.textContent='Resume reading'
let [l,h,a]=book[c];story.innerHTML='<center>'+l+'</center><h2>'+h+'</h2>'+a.map(t=>'<p>'+t.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p>').join('')+(c===26?'<hr><h3>One last ticket</h3><p>What would you like to do one more time before everybody gets busy?</p>'+['My wish','Who I’d take','The day we’ll go'].map((t,i)=>'<label>'+t+'<input oninput="set('+i+',this.value)"></label>').join('')+'<small>Saved on this device</small>':'')+'<div class=row>'+(c?'<button onclick="read('+(c-1)+')">← Previous</button>':'')+(c===26?'<button onclick="home()">Finish ✓</button>':'<button onclick="read('+(c+1)+')">'+book[c+1][0]+' →</button>')+'</div>'
story.querySelectorAll('input').forEach((x,i)=>x.value=get(i,''))
last={c,y};resize(0);track()
}
document.onkeydown=e=>{if(!pop.open&&e.key==='Escape')home()}
pop.addEventListener('click',event=>{
 if(event.target!==pop)return
 const r=pop.getBoundingClientRect()
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)pop.close()
})
