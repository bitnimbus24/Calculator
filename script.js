let input = document.querySelector("#input-bx");
let is= "";

let buttons= document.querySelector(".buttons")

buttons.addEventListener("click", function(e){
    if(e.target.innerText=="="){
        is=eval(is)
        
    }
    else if(e.target.innerText=="AC"){
        is=""
    }
    else if (e.target.innerText == "+/-") {
        if (is !== "") {
            is = String(-Number(is));
        }
    }
    else if (e.target.innerText == "%") {
        is = Number(is) / 100;
    }
    else{
        is+=e.target.innerText

    }
    input.value=is
})