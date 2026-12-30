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
