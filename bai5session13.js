let a = prompt("hãy nhập một dãy số có từ 10 đến 20 số.");
let b = a.split(",").map(Number);
if(b.length<10||b.length>20){
    alert("dãy số không đúng độ dài. ");
}
else{
let evenSum=0;
let oddSum=0;
for(let value of b){
if( value%2===0){
    evenSum+=value;
}
else{
    oddSum+= value;
}}
alert(`tổng số chẵn là: ${evenSum}`);
alert(`Tổng số lẻ là ${oddSum}`);}