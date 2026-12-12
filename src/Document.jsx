import React from 'react';
import { Portfolio } from './Portfolio.jsx';

const scripts = ['jquery.min', 'jquery.scrollex.min', 'jquery.scrolly.min',
  'browser.min', 'breakpoints.min', 'util', 'main'];

export function Document({ page, title, heading }) {
  return (
    <html lang="en">
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="assets/css/main.css" />
        <noscript><link rel="stylesheet" href="assets/css/noscript.css" /></noscript>
      </head>
      <body className="is-preload">
        <Portfolio page={page} heading={heading} />
        {scripts.map(name => <script key={name} src={`assets/js/${name}.js`} />)}
      </body>
    </html>
  );
}
