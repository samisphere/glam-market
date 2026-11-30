# Glam Market

Glam Market is a beauty focused e-commerce storefront built with HTML, CSS, and vanilla JavaScript. It presents makeup products across eye, face, lip, and nail categories, with shopping cart, checkout, order, and account flows.

## Features

- Browse a product catalog with images, prices in QAR, and ratings.
- Search for products by name.
- Add products to a cart and change item quantities.
- Review the cart and proceed through checkout and order confirmation.
- Create an account, log in, and view a user page.
- View returns and orders, order tracking, and delivery details.
- Responsive styling, custom illustrations, and Quicksand font assets.

> This is a front-end demonstration. Cart, order, and user data are stored in the browser; there is no server, payment processor, or real authentication service connected. Some pages are unfinished placeholders.

## Run locally

The app uses JavaScript ES modules and root-relative asset paths, so serve the project directory from a local web server instead of opening the HTML file directly.

From the `glam-market` directory, run for example:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/glam_market.html](http://localhost:8000/glam_market.html).

No package installation or build step is required.

## Project structure

```text
glam-market/
├── assets/                 # Product photography, icons, illustrations, fonts
├── data/                   # Product, cart, order, delivery, and user data modules
├── pages/                  # Shop, cart, checkout, orders, tracking, and account pages
├── scripts/                # Page behavior and shared utilities
├── styles/                 # Page and component stylesheets
├── tests-jasmine/          # Jasmine browser test runner and specs
├── tests/                  # Additional browser tests
└── glam_market.html        # Storefront home page
```

## Pages

- `glam_market.html` — storefront home page and product grid.
- `pages/shop.html` — shop page (currently marked as needing work).
- `pages/cart_items.html` — cart contents.
- `pages/checkout.html` — checkout form and order placement.
- `pages/order_confirmation.html` — order confirmation.
- `pages/return_orders.html` — returns and order history.
- `pages/tracking.html` — delivery tracking.
- `pages/accounts/` — login, account creation, and user page.

## Browser data

- `localStorage` stores the cart, orders, and locally created users.
- `sessionStorage` stores the currently logged-in user for the browser session.
- Clearing this site’s browser storage resets the saved demo data.

Use the site in the same browser and local server origin to keep this data available across pages.

## Tests

The repository includes Jasmine browser tests. With the local server running, open [http://localhost:8000/tests-jasmine/tests.html](http://localhost:8000/tests-jasmine/tests.html) to run them.

## Technologies

- HTML5
- CSS3
- JavaScript ES modules
- Browser `localStorage` and `sessionStorage`
- Jasmine 5.1.1 for browser tests
