const { nanoid } = require('nanoid');

class budget{
    constructor(userId,obj){
        this.userId=userId;
        this.budgetId=`BUD_${nanoid(10)}`;
        this.title=obj.title;
        this.category=obj.category;
        this.amount=obj.amount;
        this.month=obj.month;
        this.year=obj.year;
    }
}

module.exports = budget;
