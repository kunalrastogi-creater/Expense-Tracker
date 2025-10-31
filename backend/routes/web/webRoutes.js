let express=require('express')
const { userRoutes } = require('./userAuthRoutes')

let webRoutes=express.Router()

webRoutes.use('/userauth',userRoutes)

module.exports={webRoutes}