const service=require('../services/services');
const user=require('../model/user');
const incomes=require('../model/incomes');
const expenses=require("../model/expenses");
const budgets=require("../model/budget");

const express=require('express');
const router=express.Router();

const jwt=require('jsonwebtoken');
const { ref } = require('process');
const { log } = require('console');

//Routing logics

//Login
router.post('/login', async (req, res, next) => {
    try {
      const user1 = await service.login(req.body.emailId, req.body.password);
      const accessToken = service.generateAccessToken({ emailId: user1.emailId });
      const refreshToken = service.generateRefreshToken({ emailId: user1.emailId });
  
      const loginData = {
        _id: user1._id,
        name: user1.name,
        emailId: user1.emailId
      };
  
      res
        .setHeader("Access-Control-Expose-Headers", "Authorization")
        .setHeader("Authorization", accessToken)
        .cookie('refreshToken', refreshToken, {
          httpOnly: true,
          sameSite: 'strict',
          secure: false, // true in production with HTTPS
          maxAge: 7 * 24 * 60 * 60 * 1000
        })
        .send(loginData);
    } catch (err) {
      next(err);
    }
  });
  
router.get('/refresh-token', async(req, res, next) => {
    try{
        const refreshToken = req.cookies.refreshToken;
        // console.log(refreshToken);
        if(!refreshToken){
            return res.status(401).json({ message: "No refresh token found" });
        }

        jwt.verify(refreshToken, process.env.JWT_SECRET, async(err, decoded) => {
            if(err){
                return res.status(403).json({ message: "Invalid response token" });
            }
            const loginData = await service.getUserByEmail(decoded.emailId);

            if(!loginData){
                return res.status(404).json({ message: "User not found" })
            }

            const accessToken = service.generateAccessToken({emailId: loginData.emailId});
            const newRefreshToken = service.generateRefreshToken({emailId: loginData.emailId});

            const loginData1 = {
                _id: loginData._id,
                name:loginData.name,
                emailId:loginData.emailId
            }
            //  console.log("fetched user:"+loginData1);

            res
                .setHeader("Access-Control-Expose-Headers","Authorization")
                .cookie('refreshToken', newRefreshToken, { httpOnly: true, sameSite: 'strict', secure: false, maxAge: 7*24*60*1000 })
                .header('Authorization', accessToken)
                .send(loginData1);
        });
    }
    catch(error){
        next(error);
    }
})

router.post('/logout', async(req,res,next) =>{
    // console.log("Inside logout");
    // console.log("Before clearing:", req.cookies);
    res.clearCookie('refreshToken',{
        
        httpOnly: true,
        sameSite: 'strict',
        secure: false
    })
    res.status(200).json({message: "Logged out successfully"})
    // console.log("Cleared refreshToken cookie");

})

//Sign-Up
router.post('/signup',async(req,res,next)=>{
    try{
        // console.log("Hii")
        newUser=new user(req.body);
        user1 = await service.signup(newUser);
        res.send(user1);
    }
    catch(err){
        next(err);
    }
})

//Income Routes

//Get All Incomes
router.get('/getAllIncomes/:userId',async(req,res,next)=>{
    try{
        // console.log(req.params.userId);
        const result = await service.getAllIncomes(req.params.userId);
        res.send(result);
        // console.log(result);
    }
    catch(err){
        next(err);
    }
})

//Create a new income
router.post('/createIncome/:userId',async(req,res,next)=>{
    try{
        const userId = req.params.userId;
        const income = new incomes(userId,req.body);
        const result = await service.createIncome(income);
        res.status(201).send(result);
    }
    catch(err){
        next(err);
    }
})

//Get a particular income by using id
router.get('/incomes/:id',async(req,res,next)=>{
    try{
        const result = await service.getIncomeById(req.params.id);
        res.send(result)
    }
    catch(err){
        next(err);
    }
})

//update an income by using id
router.put('/updateIncome/:id',async(req,res,next)=>{
    try{
        const result = await service.updateIncome(req.params.id,req.body);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//delete an income by using id
router.delete('/deleteIncome/:id',async(req,res,next)=>{
    try{
        const result = await service.deleteIncome(req.params.id);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//Expenses Routes

//Get All Expenses
router.get('/getAllExpenses/:userId',async(req,res,next)=>{
    try{
        const result = await service.getAllExpenses(req.params.userId);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//Create a new expense
router.post('/createExpense/:userId',async(req,res,next)=>{
    try{
        const userId = req.params.userId;
        // console.log(userId);
        const expense = new expenses(userId,req.body);
        // console.log(expense);
        const result = await service.createExpense(expense);
        console.log(result);
        res.status(201).send(result);
    }
    catch(err){
        next(err);
    }
})

//Get a particular expense by using id
router.get('/expenses/:id',async(req,res,next)=>{
    try{
        const result = await service.getExpenseById(req.params.id);
        res.send(result)
    }
    catch(err){
        next(err);
    }
})

//update an expense by using id
router.put('/updateExpense/:id',async(req,res,next)=>{
    try{
        const result = await service.updateExpense(req.params.id,req.body);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//delete an expense by using id
router.delete('/deleteExpense/:id',async(req,res,next)=>{
    try{
        const result = await service.deleteExpense(req.params.id);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//Budget Routes

//Get All Budgets
router.get('/getAllBudgets/:userId',async(req,res,next)=>{
    try{
        const result = await service.getAllBudgets(req.params.userId);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//Create a new Budget
router.post('/createBudget/:userId',async(req,res,next)=>{
    try{
        const userId = req.params.userId;
        // console.log(userId);
        const budget = new budgets(userId,req.body);
        // console.log(expense);
        const result = await service.createBudget(budget);
        console.log(result);
        res.status(201).send(result);
    }
    catch(err){
        next(err);
    }
})

//Get a particular Budget by using id
router.get('/budgets/:id',async(req,res,next)=>{
    try{
        const result = await service.getBudgetById(req.params.id);
        res.send(result)
    }
    catch(err){
        next(err);
    }
})

//update a Budget by using id
router.put('/updateBudget/:id',async(req,res,next)=>{
    try{
        const result = await service.updateBudget(req.params.id,req.body);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})

//delete an Budget by using id
router.delete('/deleteBudget/:id',async(req,res,next)=>{
    try{
        const result = await service.deleteBudget(req.params.id);
        res.send(result);
    }
    catch(err){
        next(err);
    }
})


//get category-wise amount spent for a given month/year
router.get('/categoryTotals/:userId', async(req,res,next)=>{
    try{
        const result = await service.categoryTotals(req.params.userId);
        res.send(result);
    }
    catch(err)
    {
        next(err);
    }
})

module.exports=router;