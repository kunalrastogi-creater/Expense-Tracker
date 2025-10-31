const Expense=require('../module/expenseSchema')
const User=require('../module/userModels')


const addTotalIncome=async(req,res)=>{
    const {userId}=req.params;
    const {totalIncome}=req.body;

    const user=await User.findById(userId);
       if(!user)
        {
            return res.status(404).json({msg:'User not found'})
        }

    user.totalIncome=totalIncome;
    await user.calculateCurrentIncome();

    res.status(200).json({
        msg:'Total income updated successfully',
        totalIncome:user.totalIncome,
        currentIncome:user.currentIncome
    })


}

const addExpence=async(req,res)=>{
    try{
        const {userId}=req.params;
        console.log(userId);
        const {amount,description,category}=req.body;
        const user=await User.findById(userId);
        if(!user)
        {
            return res.status(404).json({msg:'User not found'})
        }

        const expence=await Expense.create({
            amount,
            description,
            category,
            user:userId
        });

        await user.calculateCurrentIncome();

        res.status(201).json({
            msg:'Expence add Succesfully',
            expence,
            currentIncome:user.currentIncome
        })

    }catch(e)
    {
        res.status(500).json({msg:'not expencse add',error:e.msg})
    }
}

const getUserDetails = async (req, res) => {
    try {
        // accept userId from params, query or body
        const userId = req.params.userId || req.query.userId || req.body.userId;
        if (!userId) {
            return res.status(400).json({ msg: 'userId is required' });
        }

        // exclude password and mongoose __v
        const user = await User.findById(userId).select('-userPassword -__v');
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        // optionally include user's expenses
        const expenses = await Expense.find({ user: userId });

        res.status(200).json({
            msg: 'User details fetched successfully',
            user,
            expenses
        });
    } catch (e) {
        res.status(500).json({ msg: 'Error fetching user details', error: e.message });
    }
}

module.exports={addExpence,addTotalIncome,getUserDetails}