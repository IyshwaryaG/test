import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import registerServiceWorker from './registerServiceWorker';
import { applyPolyfills, defineCustomElements } from 'h8k-components/loader';

const rootElement = document.getElementById('root') as HTMLElement;

ReactDOM.render(<App />, rootElement);

registerServiceWorker();

applyPolyfills().then(() => {
    defineCustomElements(window);
});
