const model=require('../model/model.js')
const validators=require('../utilities/validator')
const jwt=require('jsonwebtoken')
const services={}

//generate Access Token
services.generateAccessToken = ({emailId})=>{
    const payload = {
        emailId
    };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN});
    return accessToken;
}

//generate Refresh Token
services.generateRefreshToken = ({emailId})=>{
    const payload = {
        emailId
    };
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d'});
    return refreshToken;
}

//login service
services.login=async(emailId,password)=>{
    try{
        validators.validateEmail(emailId);
        validators.validatePassword(password);
        user=await model.checkUser(emailId,password);
        return user;
    }
    catch(err){
        let error=new Error(err.message);
        throw error;
    }
}

services.getUserByEmail = async(emailId) =>{
    try{
        return await model.getUserByEmail(emailId);
    }
    catch(err){
        // console.log("Error in service");
        const error = new Error(err.message);
        error.status = 500;
        throw error;
    }
}

//signup service
services.signup=async (newUser)=>{
    try{
        validators.validateEmail(newUser.emailId);
        validators.validatePassword(newUser.password);
        // console.log(model);
        user = await model.registerUser(newUser);
        // console.log(user);
        return user;
    }
    catch(err){
        let error=new Error(err.message);
        error.status=500;
        throw error;
    }
}

//Incomes services

//Get all Incomes
services.getAllIncomes = async(userId) =>{
    try{
        // console.log(userId);
        return await model.getAllIncomes(userId);
    }
    catch(error){
        throw error;
    }
}

//Create new Income
services.createIncome = async(data) =>{
    try{
        return await model.createIncome(data);
    }
    catch(error){
        throw error;
    }
}

//Get a particular income by using id
services.getIncomeById = async(incomeId) =>{
    try{
        return await model.getIncomeById(incomeId);
    }
    catch(error){
        throw error;
    }
}

//update an income by using id
services.updateIncome = async(incomeId,data) =>{
    try{
        return await model.updateIncome(incomeId,data);
    }
    catch(error){
        throw error;
    }
}

//delete an income by using id
services.deleteIncome = async(incomeId) =>{
    try{
        return await model.deleteIncome(incomeId);
    }
    catch(error){
        throw error;
    }
}

//Expenses Services

//Get All Expenses
services.getAllExpenses = async(userId) =>{
    try{
        return await model.getAllExpenses(userId);
    }
    catch(error){
        throw error;
    }
}

//Create new Expense
services.createExpense = async(data) =>{
    try{
        // console.log(data);
        return await model.createExpense(data);
    }
    catch(error){
        throw error;
    }
}

//Get a particular expense by using id
services.getExpenseById = async(expenseId) =>{
    try{
        return await model.getExpenseById(expenseId);
    }
    catch(error){
        throw error;
    }
}

//update an expense by using id
services.updateExpense = async(expenseId,data) =>{
    try{
        return await model.updateExpense(expenseId,data);
    }
    catch(error){
        throw error;
    }
}

//delete an expense by using id
services.deleteExpense = async(expenseId) =>{
    try{
        return await model.deleteExpense(expenseId);
    }
    catch(error){
        throw error;
    }
}

//Budgets Services

//Get All Budgets
services.getAllBudgets = async(userId) =>{
    try{
        return await model.getAllBudgets(userId);
    }
    catch(error){
        throw error;
    }
}

//Create new budget
services.createBudget = async(data) =>{
    try{
        // console.log(data);
        return await model.createBudget(data);
    }
    catch(error){
        throw error;
    }
}

//Get a particular budget by using id
services.getBudgetById = async(budgetId) =>{
    try{
        return await model.getBudgetById(budgetId);
    }
    catch(error){
        throw error;
    }
}

//update a budget by using id
services.updateBudget = async(budgetId,data) =>{
    try{
        return await model.updateBudget(budgetId,data);
    }
    catch(error){
        throw error;
    }
}

//delete a budget by using id
services.deleteBudget = async(budgetId) =>{
    try{
        return await model.deleteBudget(budgetId);
    }
    catch(error){
        throw error;
    }
}

//get category-wise amount spent for a given month/year
services.categoryTotals = async(userId) =>{
    try{
        return await model.categoryTotals(userId);
    }
    catch(error){
        throw error;
    }
}

module.exports=services