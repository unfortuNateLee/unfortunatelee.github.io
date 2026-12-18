'use strict'
const $ = s => document.querySelector(s)
const list = s => Array.from(document.querySelectorAll(s))
const count = (i,n) => [i+1,n].map(x => String(x).padStart(2,'0')).join(' / ')
const cycle = (i,n) => (i+n)%n
const movie=$('video'), start=$('.start'), chapters=list('#chapters button')
const pairs=list('#photos button'), tiles=list('.tile')
const big=$('#big'), light=$('#lightbox'), viewer=$('#pairViewer')
const split=$('#split'), handle=$('.compareHandle'), range=$('.compareHandle input')
let chapter=-1,index=0,detail=0
function reveal(node) {
 const row=node.parentElement, r=row.getBoundingClientRect(), p=node.getBoundingClientRect()
 if(p.left<r.left||p.right>r.right)row.scrollLeft+=(p.left+p.right-r.left-r.right)/2
 if(p.top<r.top||p.bottom>r.bottom)row.scrollTop+=(p.top+p.bottom-r.top-r.bottom)/2
}
function select(items,i) {
 items.forEach((el,j)=>j===i?el.setAttribute('aria-current','true'):el.removeAttribute('aria-current'))
 reveal(items[i])
}
function follow() {
 let i=0
 while(i+1<chapters.length&&+chapters[i+1].dataset.time<=movie.currentTime+.015)i++
 if(i===chapter)return
 chapter=i
 select(chapters,i)
 $('#current').textContent=count(i,chapters.length)
}
function play(t) {
 start.hidden=true
 movie.controls=true
 if(typeof t==='number')movie.currentTime=t
 movie.play().catch(e=>{if(e.name!=='AbortError')$('.movieError').hidden=false})
 follow()
}
if(!movie.error){
 movie.controls=false
 start.hidden=false
}
start.onclick=()=>{play(0);movie.focus({preventScroll:true})}
movie.addEventListener('play',()=>{start.hidden=true;movie.controls=true})
movie.addEventListener('timeupdate',follow)
movie.addEventListener('seeked',follow)
function playbackError(){start.hidden=true;movie.controls=true;$('.movieError').hidden=false}
movie.addEventListener('error',playbackError)
if(movie.error)playbackError()
chapters.forEach(b=>b.onclick=()=>play(+b.dataset.time))
follow()

// The same video plays from the cover, chapter buttons and native controls.
// Keep the screen awake only while the film is playing in the foreground.
if(navigator.wakeLock){
 let lock=null, requesting=false, inPage=true
 const needed=()=>inPage&&!document.hidden&&!movie.paused&&!movie.ended&&!movie.error
 function release(){
  const held=lock
  lock=null
  if(held)held.release().catch(()=>{})
 }
 async function syncScreen(){
  if(!needed())return release()
  if(requesting||lock&&!lock.released)return
  requesting=true
  try{
   const held=await navigator.wakeLock.request('screen')
   lock=held
   held.addEventListener('release',()=>{if(lock===held)lock=null},{once:true})
   // Pause or navigation can happen while the request is pending.
   if(!needed())release()
  }catch{
   // Power-saving settings can deny the request. Leave playback alone.
  }finally{requesting=false}
 }
 movie.addEventListener('playing',syncScreen)
 for(const type of ['pause','ended','emptied','error'])movie.addEventListener(type,release)
 document.addEventListener('visibilitychange',syncScreen)
 window.addEventListener('pagehide',()=>{inPage=false;release()})
 window.addEventListener('pageshow',()=>{inPage=true;syncScreen()})
}

function setCut() {
 $('.pair').style.setProperty('--cut',range.value+'%')
 range.setAttribute('aria-valuetext',range.value+'% photograph, '+(100-range.value)+'% recreation')
}
range.oninput=setCut
function showPair(i) {
 index=cycle(i,pairs.length)
 const data=pairs[index].dataset
 $('#original').src=data.photo
 $('#original').alt='Family photograph · '+data.title
 $('#recreation').src=data.render
 $('#recreation').alt='Recreated view · '+data.title
 $('#pairName').textContent=data.title
 $('#pairDate').textContent=data.date
 $('#pairCounter').textContent=count(index,pairs.length)
 select(pairs,index)
 range.value='50'
 setCut()
 if(big.open)big.scrollTop=0
}
pairs.forEach((button,i)=>button.onclick=()=>showPair(i))
$('#pairViewer .prev').onclick=()=>showPair(index-1)
$('#pairViewer .next').onclick=()=>showPair(index+1)
split.onclick=()=>{
 const on=handle.hidden
 handle.hidden=!on
 split.setAttribute('aria-pressed',String(on))
 split.textContent=on?'Show both':'Slide to compare'
 $('.pair').classList.toggle('wipe',on)
 range.value='50'
 setCut()
}
function expand(){
 if(big.open)return
 movie.pause()
 $('#zoom').hidden=true
 $('#closePair').hidden=false
 big.append(viewer)
 big.showModal()
 $('#closePair').focus({preventScroll:true})
}
$('#zoom').onclick=expand
$('#closePair').onclick=()=>big.close()
big.onclose=()=>{
 $('#albumSlot').append(viewer)
 $('#zoom').hidden=false
 $('#closePair').hidden=true
 $('#zoom').focus({preventScroll:true})
}
function showDetail(i) {
 detail=cycle(i,tiles.length)
 const data=tiles[detail].dataset
 $('#detailIndex').textContent='Points of interest   ·   '+count(detail,tiles.length)
 $('#detailName').textContent=data.title
 $('#detailPic').src=data.src
 $('#detailPic').alt=data.title
 $('#visit').setAttribute('href',tiles[detail].parentElement.querySelector('.spotLink').getAttribute('href'))
 light.scrollTop=0
}
tiles.forEach((button,i)=>button.onclick=()=>{
 movie.pause()
 showDetail(i)
 light.showModal()
 $('.close').focus({preventScroll:true})
})
$('#lightbox .prev').onclick=()=>showDetail(detail-1)
$('#lightbox .next').onclick=()=>showDetail(detail+1)
$('.close').onclick=()=>light.close()
for(const box of [light,big]) {
 box.addEventListener('click',e=>{
  if(e.target!==box)return
  const r=box.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
 })
 box.addEventListener('keydown',e=>{
  if(e.target===range)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   box.querySelector(e.key==='ArrowLeft'?'.prev':'.next').click()
  }
 })
}
function swipe(target,prev,next) {
 let down=null
 target.addEventListener('touchstart',e=>{down=e.touches.length===1?e.touches[0]:null},{passive:true})
 target.addEventListener('touchend',e=>{
  if(!down||e.target===range)return
  const dx=e.changedTouches[0].clientX-down.clientX,dy=e.changedTouches[0].clientY-down.clientY
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)) (dx<0?next:prev).click()
  down=null
 },{passive:true})
}
swipe($('#detailPic'),$('#lightbox .prev'),$('#lightbox .next'))
swipe($('.pair'),$('#pairViewer .prev'),$('#pairViewer .next'))
showPair(0)
window.addEventListener('resize',()=>{reveal(chapters[chapter]);reveal(pairs[index])})
