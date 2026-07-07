function mulai(){cover.classList.add('hidden');isi.classList.remove('hidden');}
const h=document.getElementById('hearts');
setInterval(()=>{const s=document.createElement('span');s.innerHTML='❤';s.style.left=Math.random()*100+'vw';s.style.fontSize=(12+Math.random()*28)+'px';s.style.animationDuration=(3+Math.random()*4)+'s';h.appendChild(s);setTimeout(()=>s.remove(),7000);},180);
