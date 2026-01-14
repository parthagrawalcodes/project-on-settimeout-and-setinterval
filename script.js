let btn=document.querySelector('button');
let h1=document.querySelector('h1');
let inner=document.querySelector('.inner');

btn.addEventListener('click',function(){
    btn.style.pointerEvents='none';
    
    let counter=0;
    let int = setInterval(function(){
        counter++;
        inner.style.width=counter+'%';
        h1.innerHTML=counter+'%';
    },100); 

    setTimeout(function(){
        clearInterval(int);
        btn.style.opacity=0.5;
        btn.innerHTML='Downloaded';
    },10000);
    
})