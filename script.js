// // let name = document.querySelector("#name");
//     let name = document.querySelector("#name");
// // let email = document.querySelector(#email);
// // let pass = document.querySelector(#pass);
// // let phone = document.querySelector(#phone);
// // let btn = document.querySelector(#btn);
// let form = document.querySelector("#form");

// form.addEventListener("submit", function(event){
//      event.preventDefault();
 
//     console.log(name.value);

// })


let name = document.querySelector("#name");
let form = document.querySelector("#form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log(name.value);
});

