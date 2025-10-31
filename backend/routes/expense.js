const express=require('express');
const { addExpence, addTotalIncome, getUserDetails } = require('../controllers/dashboardController');

const routes=express.Router();

// routes.get('/addexpence',(req,res)=>{
//     // console.log('expense routes working')
//     res.send("expense routes working")
// })
routes.post('/total-income/:userId',addTotalIncome)
routes.post('/addexpence/:userId',addExpence);
routes.get('/user/:userId', getUserDetails);

module.exports=routes