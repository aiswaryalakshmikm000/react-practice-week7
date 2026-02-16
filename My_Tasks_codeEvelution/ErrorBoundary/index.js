const express = require('express')

const app = express()

const check = (req,res,next) => {
    if(req.method !== 'PUT' && req.method !== 'POST') {
        return res.status(403).json({message: 'Pust and Post method possible'})
    }
    next()
}
app.use(check)

app.get('/', (req,res) => {
    console.log('hii')
})

app.listen