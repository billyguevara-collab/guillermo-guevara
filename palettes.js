// Paletas [fondo, texto]. Se elige una al azar al entrar y en cada enlace interno,
// nunca la que estaba en pantalla. Se carga en <head> para que no se vea otro color antes.
{
const palettes=[['#0b3b40','#cdebdc'],['#dcdc7c','#000000'],['#f0892b','#000000'],['#e6b0bd','#24060f'],['#8db4e2','#000000'],['#a59bb3','#10041a'],['#a51d17','#ffdccf']]
let current=-1
try{current=+(localStorage.getItem('palette')??-1)}catch{}
const change=()=>{
const options=palettes.map((_,i)=>i).filter(i=>i!==current)
current=options[Math.floor(Math.random()*options.length)]
const [bg,ink]=palettes[current],root=document.documentElement.style
root.setProperty('--bg',bg);root.setProperty('--ink',ink)
document.querySelector('meta[name=theme-color]').content=bg
try{localStorage.setItem('palette',current)}catch{}
}
change()
document.addEventListener('click',e=>{
if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.target.closest('a[href^="#"]'))change()
})
}
