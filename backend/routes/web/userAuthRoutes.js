let express=require('express')
const { addRegister, userLogin } = require('../../controllers/web/userRegisterController')

let userRoutes=express.Router()


userRoutes.post('/register',addRegister)
userRoutes.post('/login',userLogin)

module.exports={userRoutes}
