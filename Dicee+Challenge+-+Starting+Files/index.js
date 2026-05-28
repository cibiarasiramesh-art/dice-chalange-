let num1=Math.ceil(Math.random()*6);
let num2=Math.ceil(Math.random()*6);


let img1 =document.querySelector(".img1");
let img2=document.querySelector(".img2");


img1.setAttribute("src",`./images/dice${num1}.png`);
img2.setAttribute("src",`./images/dice${num2}.png`);


if(num1>num2){
    document.getElementById("tagName").innerHTML="Player 1 Won";
}
else if(num2>num1){
    document.getElementById("tagName").innerHTML="Player 2 Won";
}

else{
    document.getElementById("tagName").innerHTML="Draw";
}