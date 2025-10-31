let mongoose=require('mongoose')
const Expense=require('./expenseSchema')

let userSchema=mongoose.Schema({
    userName:{
        type:String,
        required:[true,'please fill user name']
    },
    userEmail:{
        type:String,
        unique:true,
        required:[true,'please fill email'],
        trim:true,
        lowercase:true
    },
    userPassword:{
        type:String,
        required:[true,'please fill password']
    },
    totalIncome:{
        type:Number,
        default:0
    },
    totalExpense:{
        type:Number,
        default:0
    },
    currentIncome:{
        type:Number,
        default:0
    }
})

userSchema.methods.calculateCurrentIncome = async function () {
  const expenses = await Expense.find({ user: this._id });
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    this.totalExpense = totalExpenses;
    this.currentIncome = this.totalIncome - totalExpenses;

  await this.save();
  return this.currentIncome;
};


let userModel=mongoose.model('user',userSchema)

module.exports = userModel