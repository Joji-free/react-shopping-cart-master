import React, { useState } from 'react';
import { Route } from 'react-router-dom';
import data from './data';

// Components
import Navigation from './components/Navigation';
import Products from './components/Products';
import ShoppingCart from './components/ShoppingCart';

function App() {
	const [products] = useState(data);
	const [cart, setCart] = useState([]);

	const addItem = item => {
		setCart(currentCart => {
			const existingItem = currentCart.find(cartItem => cartItem.id === item.id);

			if (existingItem) {
				return currentCart.map(cartItem =>
					cartItem.id === item.id
						? { ...cartItem, quantity: cartItem.quantity + 1 }
						: cartItem
				);
			}

			return [...currentCart, { ...item, quantity: 1 }];
		});
	};

	const removeItem = item => {
		setCart(currentCart => {
			const existingItem = currentCart.find(cartItem => cartItem.id === item.id);

			if (!existingItem) {
				return currentCart;
			}

			if (existingItem.quantity > 1) {
				return currentCart.map(cartItem =>
					cartItem.id === item.id
						? { ...cartItem, quantity: cartItem.quantity - 1 }
						: cartItem
				);
			}

			return currentCart.filter(cartItem => cartItem.id !== item.id);
		});
	};

	return (
		<div className="App">
			<Navigation cart={cart} />

			{/* Routes */}
			<Route exact path="/">
				<Products products={products} addItem={addItem} />
			</Route>

			<Route path="/cart">
				<ShoppingCart cart={cart} removeItem={removeItem} />
			</Route>
		</div>
	);
}

export default App;
