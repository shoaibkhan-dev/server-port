const express = require('express');

const todo = express();

const PORT = 7000;
todo.use(express.json())

const myToken = '1234'
const checkToken = (req, res, next) =>{
    console.log('welcome')
    if(req.query.token == '' || req.query.token == undefined){
       return req.send({
        status: 1,
        msg: 'please fill the token'
       })
    }
}

todo.get('/login', (req, res)=>{
    res.send({status: 1, msg: 'login page api'})
})

todo.get('/news', (req, res)=>{
    console.log(req.body)
    res.send({
        status: 2, 
        msg: 'news page api',
        bodyData: req.body, 
        queryData: req.body})
})



todo.listen(PORT, () => {
    console.log('server is running on port 7000')
})


