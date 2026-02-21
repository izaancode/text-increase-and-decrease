var text = document.getElementById("text");

var fontSize = 24; 
text.style.fontSize = fontSize + "px";

var increaseBtn = document.getElementById("increaseBtn");
var decreaseBtn = document.getElementById("decreaseBtn");

increaseBtn.addEventListener("click", function() {
    if(fontSize < 50){  
        fontSize += 2;
        text.style.fontSize = fontSize + "px";
    }
});

decreaseBtn.addEventListener("click", function() {
    if(fontSize > 10){  
        fontSize -= 2;
        text.style.fontSize = fontSize + "px";
    }
});