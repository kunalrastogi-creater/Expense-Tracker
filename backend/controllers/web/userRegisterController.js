const User = require("../../module/userModels")
let bcrypt=require('bcrypt')
let  saltRounds = 10;

let addRegister=(req,res)=>{
    let {userName,userEmail,userPassword,rePassword}=req.body
    let obj

    if(userPassword==rePassword)
    {
        let  hash = bcrypt.hashSync(userPassword, saltRounds);
        
    // let insertObj={userName,userEmail,userPassword:hash}
    // User.insertOne(insertObj)
    User.create({userName,userEmail,userPassword:hash})
    .then((resApi)=>{
        obj={
            status:1,
            msg:'data insert'
        }
        res.send(obj)
    })
    .catch((error)=>{
        let errorMsg
        if(error.code==11000)
        {
          errorMsg='please unique email'
        }
        if(error.errors)
        {
            if(error.errors.userName)
            {
                errorMsg=error.errors.userName.message
            }
            
            if(error.errors.userEmail)
            {
                errorMsg=error.errors.userEmail.message
            }
            
            if(error.errors.userPassword)
            {
                errorMsg=error.errors.userPassword.message
            }
        }
        obj={
            status:0,
            msg:errorMsg
        }
        res.send(obj)
    })
    }
    else{
       obj={
        status:0,
        msg:'password and repassword are not same'
       }
       res.send(obj)
    }
}


let userLogin=async (req,res)=>{
   let {userEmail,userPassword}=req.body
   let obj
   let checkEmail=await User.find({userEmail})
   console.log(checkEmail)
   if(checkEmail)
   {
      let pass=checkEmail[0].userPassword
      console.log(pass)
     let decode= bcrypt.compareSync(userPassword, pass)
      if(decode)
      {
          obj={
            status:1,
            msg:'successfully login',
            user:checkEmail[0]
          }   
      }
      else{
        obj={
            status:0,
            msg:'plase fill correct password'
        }
      }

   }
   else{
    obj={
        status:0,
        msg:'please login'
    }
   }
   res.send(obj)
    
}

module.exports={addRegister,userLogin}