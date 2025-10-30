function calcular() {
     let num1=document.querySelector("#num1"); 
     let num2=document.querySelector("#num2"); 
     const resul=document.querySelector(".resultado"); 
     num1=parseInt(num1.value); num2=parseInt(num2.value);
      resul.innerText=num1+num2; resul.style.backgroundColor="aquamarine";
       resul.style.fontSize="40px"; }