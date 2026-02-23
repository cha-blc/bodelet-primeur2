export type CartItem = {
  name: string;
  price: string;
};

let cart: CartItem[] = [];

export function addToCart(item: CartItem) {
  cart.push(item);
}

export function getCart() {
  return cart;
}