// const num=22
// if(num<10){
//     console.log("big")
// }else{
//     console.log("small")
// }
// // console.log(__dirname)
// // console.log(__filename)
// // console.log(module)
// // console.log()
// //console.log(process)
// setInterval(()=>{
//     console.log("hello world!!!")
// })
// const names= require('./2-app')
// const sayhi=require('./1-app')
// //console.log(names)
// sayhi('venky')
// sayhi(names.sh)
// sayhi(names.lah)
// const http= require('http')
// const server =http.createServer ((req,res)=>{
//     if(res.url ==='/'){

//         res.end("hello wellcome to my home page")
//     }
//     if(res.url ==='/about'){
//         res.end("here is small hestory")
//     }
//     res.end(`
//         <h1>Oops</h1>
//         <p>we cannot find the page</p>
//         <a href="/">back to home</a>   
//         `)
// })
// server.listen(5000)
const _=require('lodash')
const items=[1,[2,[3,[4]]]]
const newitems=_.flattenDeep(items)
console.log(newitems)