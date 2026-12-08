import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = props => {
	const itemCount = props.cart.reduce(
		(acc, item) => acc + item.quantity,
		0
	);

	return (
		<div className="navigation">
			<NavLink to="/">Products</NavLink>
			<NavLink to="/cart">
				Cart <span>{itemCount}</span>
			</NavLink>
		</div>
	);
};

export default Navigation;
