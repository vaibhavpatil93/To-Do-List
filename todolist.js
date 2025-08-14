const button=document.querySelector("button");
const input=document.querySelector("input");
const adddata=document.querySelector(".adddata");
button.addEventListener("click",()=>{
    if(input.value==""){
        alert("please enter something");
    }else{
         let listele=document.createElement("li");
         listele.innerText=input.value;
         adddata.append(listele);
         let span=document.createElement("span");
         span.innerText="X";
         listele.append(span);

    }
    input.value=""; 
    savedatas();
})
adddata.addEventListener("click", (e) => {
         if (e.target.tagName === "SPAN") {
               e.target.parentElement.remove();
        savedatas();
    }
});
function savedatas(){
    localStorage.setItem("data",adddata.innerHTML);
}
function showdata(){
    adddata.innerHTML=localStorage.getItem("data")||"";
}
showdata();


