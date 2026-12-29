// Paletas [fondo, texto]. La primera (petróleo) es la de llegada.
// El color solo cambia, al azar y sin repetir el actual, cuando se regresa al inicio desde otra sección.
{
const palettes=[['#0b3b40','#cdebdc'],['#dcdc7c','#000000'],['#f0892b','#000000'],['#e6b0bd','#24060f'],['#8db4e2','#000000'],['#a59bb3','#10041a'],['#a51d17','#ffdccf']]
const isHome=()=>/^#?\/?((es|en)(-|$))?(noticias)?$/.test(location.hash)
let current=0,home=isHome()
const change=()=>{
const options=palettes.map((_,i)=>i).filter(i=>i!==current)
current=options[Math.floor(Math.random()*options.length)]
const [bg,ink]=palettes[current],root=document.documentElement.style
root.setProperty('--bg',bg);root.setProperty('--ink',ink)
document.querySelector('meta[name=theme-color]').content=bg
}
addEventListener('hashchange',()=>{
const now=isHome()
if(now&&!home)change()
home=now
})
}
