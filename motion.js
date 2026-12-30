const pref=matchMedia('(prefers-reduced-motion: reduce)'),movie=document.querySelector('.hero video'),toggle=document.querySelector('.motion')
let still=get('paused',false)||pref.matches
function motion(){
 document.body.classList.toggle('still',still)
 toggle.textContent=still?'▷ Play motion':'Ⅱ Pause motion'
 if(still||!reader.hidden||document.hidden||pop.open||movie.getBoundingClientRect().bottom<0)movie.pause()
 else {if(!movie.src)movie.src='dusk.mp4';movie.play().catch(e=>{if(e.name==='NotAllowedError'){still=true;motion()}})}
}
function decorate(){
document.querySelectorAll('.portrait:not([data-art])').forEach(el=>{
 el.dataset.art='1'
 let i=Number.parseInt(el.style.getPropertyValue('--x'))/50+3*Number.parseInt(el.style.getPropertyValue('--y'))/50
 el.style.setProperty('--delay',(-.87*i)+'s')
 const details=[[[141,148],[239,145]],[[587,140],[686,141]],[[1012,277],[1087,303]],[[134,569],[236,548]],[[585,575],[684,554]],[[1022,575],[1116,570]],[[159,966],[248,976]],[[679,976]],[[1028,976],[1121,966]]]
 for(let [x,y] of details[i])el.insertAdjacentHTML('beforeend','<em style="--x1:'+((x%418)/4.18)+'%;--y1:'+((y%418)/4.18)+'%"></em>')
 for(let j=0;j<7;j++)el.insertAdjacentHTML('beforeend','<b style="--left:'+([2,8,73,17,84,92,63][j])+'%;--time:'+(-j*.72-i*.23)+'s"></b>')
})
}
toggle.onclick=()=>{still=!still;set('paused',still);motion()}
pref.onchange=()=>{still=pref.matches||get('paused',false);motion()}
new MutationObserver(()=>{decorate();motion()}).observe(pop,{attributes:true,attributeFilter:['open']})
new MutationObserver(motion).observe(reader,{attributes:true,attributeFilter:['hidden']})
new IntersectionObserver(motion).observe(movie)
document.addEventListener('visibilitychange',motion)
decorate();motion()
// Original, individually timed eyelid drawings in portrait-sheet coordinates.
const eyes=[
[[141,151,24,17,-3],[240,147,25,18,-3]],
[[590,145,24,21,-4],[684,144,24,20,2]],[],
[[133,575,24,18,-14],[236,550,24,19,-10]],
[[587,575,20,12,-9],[683,561,20,12,-9]],
[[1029,580,23,17,6],[1121,574,22,18,-7]],
[[158,965,22,15,10],[247,979,24,17,10]],
[[683,978,23,19,-10]],
[[1032,981,24,20,-12],[1121,964,23,20,-8]]]
function lids(){
for(const p of document.querySelectorAll('.portrait:not([data-lids])')){
 p.dataset.lids='1'
 const i=parseInt(p.style.getPropertyValue('--x'))/50+3*parseInt(p.style.getPropertyValue('--y'))/50
 const x=i%3*418,y=Math.floor(i/3)*418
 const strokes=eyes[i].map(([cx,cy,w,h,a])=>`<g transform="translate(${cx} ${cy}) rotate(${a})"><ellipse rx="${w+4}" ry="${h+4}" fill="${['#d88d58','#df9766','','#d88b51','#e19960','#df9868','#e19864','#df9965','#b86f48'][i]}"/><path d="M-${w} 1 Q0 15 ${w} 1 Q0 22 -${w} 1" fill="#281924"/></g>`).join('')
 p.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" class="lids" viewBox="${x} ${y} 418 418" style="--blink:${4.6+i*.33}s">${strokes}</svg>`)
}}
lids()
new MutationObserver(lids).observe(pop,{attributes:true,attributeFilter:['open']})
