const { nanoid } = require('nanoid');

class incomes{
    constructor(userId,obj){
        this.userId=userId;
        this.incomeId=`INC_${nanoid(10)}`;
        this.incomeType=obj.incomeType;
        this.amount=obj.amount;
        this.date=obj.date || new Date();
    }
}

module.exports = incomes;