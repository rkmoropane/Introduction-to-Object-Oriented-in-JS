// Amazon wishlist 

const isAuthenticated = true;
let user = {
  wishlist: []
}

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
    this.addToWishlist = this.addToWishlist.bind(this); // this binding
  }
  
  handleAddToWishlist() {
    if(isAuthenticated) {
      setTimeout(this.addToWishlist, 1000)
    }
    else {
      console.log("Please sign in to add item to wishlist");
    }
  }

  addToWishlist() {
    user.wishlist.push(this.name);
    console.log(`${this.name} has been added to the wishlist`);
    console.log(user.wishlist);
  }
}

const product1 = new Product("bat", 20)
// console.log(product1.addToWishlist());
console.log(product1.handleAddToWishlist());