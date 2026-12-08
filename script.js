const buttons = document.querySelectorAll("button");
const display = document.getElementById("display");

function calculate() {
    const maths = display.value;
            const enter = eval(maths);
            display.value = enter;
}

buttons .forEach(button => {
    button.addEventListener("click",()=>{
        const text = button.dataset.value;
        if (text === "AC") {
            display.value = "";
        }
        else if (text === "DEL"){
             const key = display.value.slice(0,-1);
             display.value = key;
        }
        else if (text === "=") {
            calculate();
        }
         else {
            display.value += text; 
        }
    })
});


document.addEventListener("keydown",(event)=>{
    const press = event.key;
    
    if ( press === "0" || press === "1" || press === "2" || press === "3" || press === "4" || press === "5" || press === "6" || press === "7" || press === "8" || press === "9" ) {
        display.value +=press;
    }
    else if (press === "+" || press === "-" || press === "*" || press === "/" || press === "%"  ) {
         display.value +=press;
    }
    else if( press === "Backspace"){
        const back = display.value.slice(0,-1);
             display.value = back;
    }
    else if (press === "Shift"){
    }
    else if (press === "Enter") {
        const expression =display.value;
        if (expression.endsWith("+")) {
            alert("Error")
        }
        else if(expression.endsWith("-")){
            alert("Error")
        }
        else if(expression.endsWith("*")){
             alert("Error")
        }
        else if(expression.endsWith("/")){
             alert("Error")
        }
        else if(expression.endsWith("%")){
             alert("Error")
        }
        else {
            calculate();
        }
    }
    else {
         alert("INVALID!")
    }
});