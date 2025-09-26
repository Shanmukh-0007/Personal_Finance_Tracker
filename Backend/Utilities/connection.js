const mongoose = require('mongoose');
const {nanoid} = require('nanoid');
const bcrypt=require('bcrypt');
const { type } = require('os');
require("dotenv").config(); 

// User Schema Creation

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
      },
      emailId:{
        type:String,
        required:true,
        unique:true
      },
      password:{
        type:String,
        required:true
      }
});

//password encryption using bcrypt
userSchema.pre('save', async function(next){
  if(!this.isModified('password'))
    return next();
  this.password = await bcrypt.hash(this.password,10);
  next();
})

//Incomes Schema Creation

const IncomeSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref:'user', 
    required: true
  },
  incomeId: {
    type: String,
    required: true,
    default: () => `INC_${nanoid(10)}`
  },
  incomeType: {
    type: String,
    enum: ['Salary', 'freelance', 'investment-returns', 'gift', 'others'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

//Expenses Schema Creation

const ExpenseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref:'user', 
    required: true
  },
  expenseId: {
    type: String,
    required: true,
    default: () => `EXP_${nanoid(10)}`
  },
  category: {
    type: String,
    enum: ['Food', 'Transport', 'Bills', 'Entertainment', 'Health', 'Others'],
    required: true
  },
  description: String,
  amount: {
    type: Number,
    required: true
  },
  date: {
    type:Date,
    default: Date.now
  }
});

// Budget Schema Creation
const BudgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref:'user', 
    required: true
  },
  budgetId: {
    type: String,
    required: true,
    default: () => `BUD_${nanoid(10)}`
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Food', 'Transport', 'Bills', 'Entertainment', 'Health', 'Others'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  month: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
BudgetSchema.index({
  userId: 1,
  category: 1,
  month: 1,
  year: 1
}, { unique: true });

// Database Connection

let dbConnection;
let db={};
db.connectDb=async ()=>{
  try{
    dbConnection=await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected successfully");
  }
  catch(er){
    console.log("DB connection failed");
  }
}

db.getUsers= async ()=>{
  dbConnection=await mongoose.connect(process.env.MONGO_URI);
  const model=await dbConnection.model("user",userSchema);
  //console.log(model);
  return model;
}

db.getIncome= async ()=>{
  dbConnection=await mongoose.connect(process.env.MONGO_URI);
  const model=await dbConnection.model("Incomes",IncomeSchema);
  return model;
}

db.getExpenses= async ()=>{
  dbConnection=await mongoose.connect(process.env.MONGO_URI);
  const model=await dbConnection.model("Expenses",ExpenseSchema);
  return model;
}

db.getBudgets = async() =>{
  dbConnection=await mongoose.connect(process.env.MONGO_URI);
  const model = await dbConnection.model("Budgets",BudgetSchema);
  return model;
}

module.exports=db;