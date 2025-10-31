let express=require('express')
let mongoose=require('mongoose')
let cors=require('cors')
const expense=require('./routes/expense')
const { webRoutes } = require('./routes/web/webRoutes')
require('dotenv').config()
let app=express()
app.use(express.json())
app.use(cors())


// web 

app.use('/web',webRoutes)

app.use('/api',expense)

mongoose.connect('mongodb://127.0.0.1:27017/tracker')
.then((resApi)=>{
    app.listen('8000',()=>{
        console.log('server start')
    })
})