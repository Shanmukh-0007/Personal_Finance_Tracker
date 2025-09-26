const { default: mongoose } = require('mongoose');
const connection=require('../Utilities/connection');
// const users = require('../model/user');
// const expenses = require('./expenses');
// const incomes = require('./incomes');
const bcrypt=require('bcrypt');
const model={}

//Perform All db operations here

model.checkUser=async(emailId,password)=>{
    try{
        // console.log(emailId + " " + password);
        users=await connection.getUsers();
        user1=await users.findOne({ emailId })
        // console.log(user1);
        if(!user1){
            throw new Error("User not found");
        }
        const isMatch =  await bcrypt.compare(password,user1.password)
        //console.log(isMatch);
        if(!isMatch){
            throw new Error("Invalid Password");
        }
        return user1;
    }
    catch(err){
        err.status=500;
        throw err;
    }
}

model.getUserByEmail = async(emailId) => {
    try{
        const users = await connection.getUsers();
        const user1 = await users.findOne({emailId});
        return user1;
    }
    catch(error){
        throw error;
    }
}

model.registerUser=async (newUser)=>{
    try{
        users=await connection.getUsers();
        //console.log(users);
        existingUser=await users.find({emailId:newUser.emailId})
        //console.log(existingUser);
        if(existingUser.length>0){
            // console.log("HIIi");
        let error=new Error("User already exists");
        error.status=500;
        throw error;
        }
        // console.log(newUser);
        user1 = await users.insertOne(newUser);
        return user1;
    }
    catch(err){
        let error=new Error(err);
        error.status=500;
        throw error;
    }
}

//Incomes DB Operations

//Get all Incomes
model.getAllIncomes = async(userId)=>{
    try{
        const incomes = await connection.getIncome();
        return await incomes.find({userId});
    }
    catch(error){
        throw error;
    }
}

//Create new Income
model.createIncome = async(data)=>{
    try{
        const incomes = await connection.getIncome();
        await incomes.insertOne(data);
        // console.log(data.incomeId);
        return data;

    }
    catch(error){
        throw error;
    }
}

//Get a particular income by using id
model.getIncomeById = async(incomeId) =>{
    try{
        const incomes = await connection.getIncome();
        const income = await incomes.findOne({incomeId: incomeId});
        if(!income){
            throw new Error("Income not found");
        }
        return income;
    }
    catch(error){
        throw error;
    }
}

//update an income by using id
model.updateIncome = async(incomeId,data) =>{
    try{
        const incomes = await connection.getIncome();
        const result = await incomes.findOneAndUpdate({incomeId:incomeId},{$set:data},{new: true});
        if(!result){
            throw new Error("Income not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//delete an income by using id
model.deleteIncome = async(incomeId) =>{
    try{
        const incomes = await connection.getIncome();
        const result = await incomes.findOneAndDelete({incomeId:incomeId});
        if(!result){
            throw new Error("Income not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//Expenses DB Operations

//Get All Expenses
model.getAllExpenses = async(userId) =>{
    try{
        const expenses = await connection.getExpenses();
        return await expenses.find({userId});
    }
    catch(error){
        throw error;
    }
}

//Create new Expense
model.createExpense = async(data) =>{
    try{
        const expenses = await connection.getExpenses();
        await expenses.insertOne(data);
        // console.log(data);
        return data;
    }
    catch(error){
        throw error;
    }
}

//Get a particular expense by using id
model.getExpenseById = async(expenseId) =>{
    try{
        const expenses = await connection.getExpenses();
        const expense = await expenses.findOne({expenseId: expenseId});
        if(!expense){
            throw new Error("Expense not found");
        }
        return expense;
    }
    catch(error){
        throw error;
    }
}

//update an expense by using id
model.updateExpense = async(expenseId,data) =>{
    try{
        const expenses = await connection.getExpenses();
        const result = await expenses.findOneAndUpdate({expenseId:expenseId},{$set:data},{new: true});
        if(!result){
            throw new Error("Expense not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//delete an expense by using id
model.deleteExpense = async(expenseId) =>{
    try{
        const expenses = await connection.getExpenses();
        const result = await expenses.findOneAndDelete({expenseId:expenseId});
        if(!result){
            throw new Error("Expense not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//Budgets DB Operations

//Get All Budgets
model.getAllBudgets = async(userId) =>{
    try{
        const budgets = await connection.getBudgets();
        return await budgets.find({userId});
    }
    catch(error){
        throw error;
    }
}

//Create new Budget
model.createBudget = async(data) =>{
    try{
        const budgets = await connection.getBudgets();
        await budgets.insertOne(data);
        // console.log(data);
        return data;
    }
    catch(error){
        throw error;
    }
}

//Get a particular budget by using id
model.getBudgetById = async(budgetId) =>{
    try{
        const budgets = await connection.getBudgets();
        const budget = await budgets.findOne({budgetId: budgetId});
        if(!budget){
            throw new Error("Budget not found");
        }
        return budget;
    }
    catch(error){
        throw error;
    }
}

//update a budget by using id
model.updateBudget = async(budgetId,data) =>{
    try{
        const budgets = await connection.getBudgets();
        const result = await budgets.findOneAndUpdate({budgetId:budgetId},{$set:data},{new: true});
        if(!result){
            throw new Error("Budget not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//delete a budget by using id
model.deleteBudget = async(budgetId) =>{
    try{
        const budgets = await connection.getBudgets();
        const result = await budgets.findOneAndDelete({budgetId:budgetId});
        if(!result){
            throw new Error("Budget not found");
        }
        return result;
    }
    catch(error){
        throw error;
    }
}

//get category-wise amount spent for a given month/year
model.categoryTotals = async(userId,month,year) =>{
    try{
        const expenseModel = await connection.getExpenses();
        const result = await expenseModel.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId),
                }
            },
            {
                $addFields: {
                    year: { $year: "$date"},
                    month: { $month: "$date"}
                }
            },
            {
                $group: {
                    _id: {
                        category: "$category",
                        year: "$year",
                        month: "$month"
                    },
                    totalSpent: { $sum: "$amount"}
                }
            },
            {
                $sort: { "_id.year": 1, "_id.month": 1}
            }
        ]);
        return result;
    }
    catch(err){
        throw error;
    }
};

module.exports=model;