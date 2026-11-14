import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './Devotional';
import './style.css';
import './enhancements.css';
import './devotional.css';
import './accessibility.css';
import './controls.css';
createRoot(document.getElementById('root')).render(<App/>);
