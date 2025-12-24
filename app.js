console.log("java script is running --->>>>>>>>")

let count = 0;

var  countValue = document.getElementById("count");
var  increase = document.getElementById("increase");
var  decrease = document.getElementById("decrease");
var  reset = document.getElementById("reset");

increase.addEventListener("click", function() {
    count++;
    countValue.textContent = count;
});

decrease.addEventListener("click",function() {
    count--;
    countValue.textContent = count;
});

reset.addEventListener("click", function() {
    count = 0;
    countValue.textContent = count;
});

