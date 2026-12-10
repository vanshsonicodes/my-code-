
// btn.addEventListener("click",()=>{
//     alert("abhisehk gandu");
//     console.log("abhisek chutiya");
// })

// btn.addEventListener("click",()=>{
//   setTimeout(()=>{
//     alert("abhisehk gandu");
//     console.log("abhisek chutiya"); 
//   },2000);
// })

// btn.addEventListener("click",()=>{
//     let count=0;
//    const my= setInterval(()=>{
//        alert("i dont know") ;
//        count++;

//        if (count===3){
//         clearInterval(my);
//        }
//     },2000);
// })

// btn.addEventListener("dblclick",()=>{
//     setTimeout(()=>{
//         alert("how are you");
//     },2000);
// })

// const btn=document.querySelector("#btn");

// const el=document.createElement("div");
// el.className="my-class";
// el.innerHTML="<span> hi bro </span> <h1> hlo how are you </h1>"

// btn.before(el);

// const input=document.querySelector("#input");
// const btn=document.querySelector("#btn");
// const list=document.querySelector("#list");

// btn.addEventListener("click",()=>{
//     const text=input.value;
//     if (text===""){
//         alert("input field is empty fill it!");
//     }
//     else{
//         const el=document.createElement("li");
//         el.innerText=text;

//         list.append(el);

//         input.value="";
//     }
// })


// const api="https://pokeapi.co/api/v2/pokemon?limit=100000";
// const list=document.querySelector("#list");

// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//     .then((response)=>response.json())
//     .then((data)=>{
//         data.results.forEach((pokemon)=>{

//             const newel=document.createElement("li");
//             newel.innerText=pokemon.name;

//             list.append(newel);
//         })
//     })
// })

// const api="https://dummyjson.com/recipes";
// const res=document.getElementById("re");

// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//     .then((response)=>response.json())
//     .then((data)=>{
//         data.recipes.forEach((recipe)=>{
//             const el=document.createElement("div");
//             el.className="my-class";
//             const images=document.createElement("img");
//             // images.src=recipe.image;
//             images.alt=recipe.name;

//             el.append(images);

//             res.append(el);
//         })
//     })
// })


// const api="https://dummyjson.com/recipes";
// const res=document.getElementById("re");

// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//     .then((response)=>response.json())
//     .then((data)=>{
//         data.recipes.forEach((recipe)=>{
//             const el=document.createElement("div");
//             el.className="my-class";
//             const images=document.createElement("p");
            
//             images.innerText=recipe.name;
//             images.style.color="red";
//             images.style.backgroundColor="pink";
//             images.style.border="1px solid black";
//             images.style.width="200px";
//             images.style.padding="20px";
//             images.style.marginLeft="25vw";
//             el.append(images);

//             res.append(el);
//         })
          
//     })
    
// })
