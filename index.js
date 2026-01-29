const express = require('express');
const { checkToken } = require('./checkTokenMiddleware');

const app = express();

const PORT = 1000;
app.use = (express.json())

app.use(checkToken)

app.get('/login', checkToken , (req, res)=>{
    res.send({isSuccess: true, message: 'login server api'})
})

app.get('/news/:id', (req, res)=>{
    const currendId = req.params.id
    res.send({status: 1, msg: 'news page api'+ currendId})
})

app.post('/product', (req, res)=>{
    console.log(req.body)
    res.send({
        status: 1, 
        message: 'product page api',
        bodyData: req.body,
        queryData: req.body
    })
})


app.listen(PORT, ()=>{
    console.log('server is running on port 1000')
});



