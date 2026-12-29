// Paletas [fondo, texto]. La primera (petróleo) es exclusiva del inicio y ahí no cambia.
// En cada cambio de página, las demás toman otra al azar, nunca la que estaba en pantalla.
{
const palettes=[['#0b3b40','#cdebdc'],['#dcdc7c','#000000'],['#f0892b','#000000'],['#e6b0bd','#24060f'],['#8db4e2','#000000'],['#a59bb3','#10041a'],['#a51d17','#ffdccf']]
const page=()=>location.hash.replace(/^#\/?/,'').replace(/^(es|en)(-|$)/,'')||'noticias'
let current=0,last=page()
const change=()=>{
const options=palettes.map((_,i)=>i).filter(i=>i&&i!==current)
current=last==='noticias'?0:options[Math.floor(Math.random()*options.length)]
const [bg,ink]=palettes[current],root=document.documentElement.style
root.setProperty('--bg',bg);root.setProperty('--ink',ink)
document.querySelector('meta[name=theme-color]').content=bg
}
change()
addEventListener('hashchange',()=>{
const now=page()
if(now===last)return
last=now
change()
})
}
