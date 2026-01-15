const buttons = document.querySelectorAll(".button");  //HTML ke sab elements jinki class="button" hai, unko ek list
const body = document.getElementById("body");  //body element ko select karo
// const hed = document.querySelector(".header");
buttons.forEach(function(x){
   x.addEventListener("click",function(e){
        if(e.target.id === 'grey'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'white'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'blue'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'yellow'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'green'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'red'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'purple'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'pink'){
            body.style.backgroundColor = e.target.id;
        }else if(e.target.id === 'reset'){
            body.style.backgroundColor = "";
        }   
   })
})

