import React from 'react';

const Item = props => {
	return (
		<div className="shopping-cart_item">
			<img src={props.image} alt={`${props.title} book`} />

			<div>
				<h1>{props.title}</h1>
				<p>$ {(props.price * props.quantity).toFixed(2)}</p>
				<p className="quantity">Quantity: {props.quantity}</p>
				<button onClick={() => props.removeItem(props)}>
					Remove from cart
				</button>
			</div>
		</div>
	);
};

export default Item;
