import React from 'react';
import ReactDOM from 'react-dom/client';
import { publicReplacement } from './seo/hosting';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
const app = <React.StrictMode><App /></React.StrictMode>;

/**
 * A pre-rendered page is taken over as it is. The browser renders afresh instead when the HTML belongs to another
 * address (a page published after the last build), or when the first view can differ from it: a form with an unsent
 * enquiry kept from earlier, or details passed in the address.
 */
const unsentEnquiry = () => {
  try {
    return Object.keys(sessionStorage).some((key) => key.startsWith('tmt_unsent_enquiry_'));
  } catch {
    return false;
  }
};
const path = window.location.pathname.replace(/\/+$/, '') || '/';
const prerendered = window.__TMT_DATA__?.path === path && root.hasChildNodes() && !window.location.search && !unsentEnquiry();

const replacement = publicReplacement(window.location);
if (replacement) {
  window.location.replace(replacement);
} else if (prerendered) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
