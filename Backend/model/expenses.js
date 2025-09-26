const { nanoid } = require('nanoid');

class expenses{
    constructor(userId,obj){
        this.userId=userId;
        this.expenseId=`EXP_${nanoid(10)}`;
        this.category=obj.category;
        this.description=obj.description;
        this.amount=obj.amount;
        this.date=obj.date || new Date();
    }
}

module.exports = expenses;