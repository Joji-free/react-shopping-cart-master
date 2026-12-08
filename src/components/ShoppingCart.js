import React from 'react';

// Components
import Item from './ShoppingCartItem';

const ShoppingCart = props => {
	const getCartTotal = () => {
		return props.cart
			.reduce((acc, value) => acc + value.price * value.quantity, 0)
			.toFixed(2);
	};

	const getItemCount = () => {
		return props.cart.reduce((acc, item) => acc + item.quantity, 0);
	};

	return (
		<div className="shopping-cart">
			{props.cart.length === 0 && (
				<p className="shopping-cart__empty">Your cart is empty.</p>
			)}

			{props.cart.map(item => (
				<Item key={item.id} {...item} removeItem={props.removeItem} />
			))}

			<div className="shopping-cart__checkout">
				<p>
					{getItemCount()} item(s) — Total: ${getCartTotal()}
				</p>
				<button>Checkout</button>
			</div>
		</div>
	);
};

export default ShoppingCart;
