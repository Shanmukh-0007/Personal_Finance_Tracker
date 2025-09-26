const express=require('express')
const app=express()
const dotenv=require('dotenv')
const db=require('./Utilities/connection')
const router = require('../Backend/Routes/router')

const cors = require('cors')
const cookieParser = require('cookie-parser')

dotenv.config()

const requestLogger=require('./utilities/requestLogger')
const errorLogger=require('./utilities/errorLogger')


app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: false }));

app.use('/',requestLogger);
app.use('/',(req,res,next)=>{
    db.connectDb().then(data=>{
        next();
    }).catch(error=>{
        next(error);
    })
})
app.use('/',router);
app.use('/',errorLogger);

const PORT = process.env.PORT;
console.log(PORT);

app.listen(PORT,()=>{
    console.log(`Server is running at port no ${PORT}`);
})