
let emailElemt=document.getElementById('emailEl');
let passwordElemt=document.getElementById('passwordE1');
let btnElemnt=document.getElementById('btnElemnt');
btnElemnt.addEventListener('click', ()=>{

let email=emailElemt.value
let password=passwordElemt.value
let data={

email:email,
password:password}
fetch("http:/localhost:8000/submit", {

method: 'POST',

headers: {

'Content-Type': 'application/json'

},

body:JSON.stringify(data)

}).then((response)=>{

console.log(response)

return response.json()

}).then((data)=>{

console.log(data)

}).catch((error)=>{

console.log(error)

})

})