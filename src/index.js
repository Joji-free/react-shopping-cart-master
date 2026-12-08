import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, withRouter } from 'react-router-dom';
import './sass/index.scss';
import App from './App';

const AppWithRouter = withRouter(App);
const container = document.getElementById('root');
const root = createRoot(container);

root.render(
	<Router>
		<AppWithRouter />
	</Router>
);
