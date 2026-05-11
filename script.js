class User {
    constructor(name,email){
        this.name = name
        this.email = email
    }
    login(email,name){
        if(email === this.email && name=== this.name ){
            console.log("logged in");
        }else{
            console.log("error");
        }
    }
    logout(){
        console.log("logged out");
        
    }
    
}
let user1= new User("faria","faria@gmail.com");
user1.login("faria@gmail.com","faria");
user1.logout();


class Account{
    #balance = 0
    constructor(account_no){
        this.account_no = account_no
        console.log(this.account_no);    
    }
    showbalance(){
        return this.#balance;
    }
    deposite(amount){
        this.#balance += amount;
    }
    withdraw(amount){
        if(amount > this.#balance){
            console.log("insuficient Funds");
        }else{
            this.#balance -= amount;
        }
    }
    transfer(amount,anotherAccount){
        if(amount <= this.#balance){
            this.#balance -= amount
            anotherAccount.deposite(amount)
            console.log("transfer successfull");
        }else{
            console.log("transfer failed");
        }
    }
}
let acc1 = new Account(1000)
let acc2 = new Account(500)

acc1.deposite(100);
acc1.withdraw(50);

console.log("balance:", acc1.showbalance());

acc1.transfer(20, acc2);

console.log("Account2 balance:", acc2.showbalance());

class Customer extends User {
    constructor(name, email) {
        super(name, email);
        this.cart = [];
        this.Account = new Account(0);
    }

    addToCart(product) {
        this.cart.push(product);
        console.log(product + "added to cart");
    }

    removefromCart(product) {
        let index = this.cart.indexOf(product);

        if (index !== -1) {
            this.cart.splice(index, 1);
            console.log(product + " removed from cart");
        } else {
            console.log(product + " not found in cart");
        }
    }

    checkout() {
        console.log("checkout items", this.cart);
        this.cart = [];
    }
}

let customer1 = new Customer("faria", "faria@gmail.com");

customer1.login("faria@gmail.com","faria");

customer1.addToCart("ayan");
customer1.addToCart("work");

customer1.checkout();

customer1.Account.deposite(500);

console.log(
    "customer balance",
    customer1.Account.showbalance()
);