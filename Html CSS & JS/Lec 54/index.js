// const t1 = performance.now();

 let body = document.querySelector("body");

// for(let i=0; i<100; i++){
//     let para = document.createElement("p");
//     para.textContent = "This is the para "+ i;
//     document.body.appendChild(para);
// }

// const t2 = performance.now();
// console.log("Total time is :" , t2-t1);

// // Method No 2
// const t3 = performance.now();

// let myDiv = document.createElement("div");
// for(let i=0; i<100; i++){
//     let para = document.createElement("p");
//     para.textContent = "This is the para"+i;
//     myDiv.appendChild(para);
// }
// document.body.appendChild(myDiv);

// const t4 = performance.now();

// console.log("Total time is :" , t4-t3);


// By using fragmentDocument
let fragment = document.createDocumentFragment();

for(let i =1; i<100; i++){
    let para = document.createElement("p");
    para.textContent = "Hain JEE " + i + " NO Hai";
    fragment.appendChild(para);
}

document.body.appendChild(fragment);