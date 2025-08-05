let input = document.querySelector(".input") ;
let btn = document.querySelector(".add") ;
let tasks = document.querySelector(".tasks") ;

let arrData = []
window.onload = () => {
    if(localStorage.getItem("data")){
        arrData = JSON.parse(localStorage.getItem("data")) ;
        addTasks(arrData)
    }
}
btn.onclick = (e) => {
    arrData.push({"id":Date.now(),"message":input.value});
    localStorage.setItem("data",JSON.stringify(arrData)) ;
    input.value = "" ;
    addTasks(arrData) ;
}

function addTasks(arrData){
    tasks.innerHTML = "" ;
    arrData.forEach(element => {
        let task = document.createElement("div") ;
        let p = document.createElement("p") ;
        p.innerHTML = element.message ;
        let span = document.createElement("span") ;
        span.innerHTML = "delete" ;
        task.classList.add("task") ;
        task.append(p,span) ;
        task.id = element.id ;
        tasks.append(task) ;
    });
}

tasks.onclick = (e) => {
    if(e.target.innerHTML = "delete"){
        e.target.parentElement.remove()
        for(let index in arrData){
            if(arrData[index].id = e.target.parentElement.id){
                arrData.splice(index,1) ;
                localStorage.setItem("data",JSON.stringify(arrData)) ;
                break ;
            }
        }
    }
}