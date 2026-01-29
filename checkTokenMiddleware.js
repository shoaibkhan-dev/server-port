const myToken = '12345'
const checkToken = (req, res, next) => {
    console.log('welcome')
     if(req.query.token == "" || req.query.token == undefined){
        return res.send({
            status: 1,
            msg: "please fill the token"
        })
     }
     
     if(req.query.token!== myToken){
        return res.send({
            status: 0,
            msg: 'please fill the correct token' 
        })
     }


    next()
}

module.exports={checkToken}