function createBankAccount(){
    let balance = 0;
    let tranHistory = [];
    return {
        deposit(amount){
            if(amount<=0){
                console.log("Deposit amount must be positive.");
            }
            balance += amount;
            tranHistory.push(`Deposited: $${amount}`);
        
        return 'Deposited: $' + amount;
    },
        withdraw(amount){
            if(amount<=0){
                console.log("Withdrawal amount must be positive.");
            }
            if(amount > balance){
                console.log("Insufficient funds.");
            }
            balance -= amount;
            tranHistory.push(`Withdrew: $${amount}`);
            return 'Withdrew: $' + amount;
        },
        getBalance(){
            return balance;
        },
        getTransactionHistory(){
            return tranHistory;
        }
    };
}
module.exports = createBankAccount;