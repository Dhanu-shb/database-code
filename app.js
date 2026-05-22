let express=require('express')
let cros=require('cors')
let app=express()

app.use(cros({ origin:"*"

}))

app.use(express.json())

app.post('/submit', (request, response)=>{

console.log(request)

let data=request.body 
console.log(data); 
response.json({message: 'Hello from Server', data:data })

})

app.listen(8000, 'localhost',()=>{

console.log("server starting....");

})