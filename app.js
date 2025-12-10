const start=document.getElementById('start');
const stop= document.getElementById('stop');
const disply=document.getElementById('display');
let intervalId;

 const generateRandomColour= function(){
   let colour ="0123456789ABCDEF";
   let hash="#";
   for(let i=0;i<6;i++){
        hash+=colour[Math.floor(Math.random()*16)];
   }
   return hash;
 }
start.addEventListener('click',()=>{
   if(!intervalId)
      intervalId=setInterval(()=>{
         let newcolor=generateRandomColour();
         document.body.style.backgroundColor=newcolor;
      disply.textContent=`Colour code: ${newcolor}`;},1000);

 }
   );
  stop.addEventListener('click',()=>{
      clearInterval(intervalId);
      intervalId=null;
   }
);
