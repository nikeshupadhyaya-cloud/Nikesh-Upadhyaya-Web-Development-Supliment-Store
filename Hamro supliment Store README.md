# Hamro Supplement Store

"Ramro Pani, Sasto Pani"

## Overview

Hamro Supplement Store is a front-end e-commerce web application developed as a 2nd-semester college web development project. The website is designed for gym enthusiasts, athletes, and students in Nepal who want to browse and order fitness supplements at affordable prices in Nepalese Rupees (NPR).

The main goal of this project is to demonstrate how core web technologies—HTML, CSS, and JavaScript—work together to build an interactive online store without relying on external frameworks or backend servers.

## Folder Structure

```text
hamro-supplement-store/
|
|-- index.html      (Main webpage layout, navigation, product section, and checkout modal)
|-- style.css       (Custom dark-mode theme, CSS Grid, Flexbox, and form styling)
|-- script.js       (Product array data, search/filter logic, shopping cart, and order confirmation)
|-- README.md       (Project documentation and setup guide)
```

## Features

- Product Catalog: Displays six gym supplements with descriptions, categories, and pricing in NPR.
- Live Search Bar: Filters products in real time as the user types keywords into the search field.
- Category Filtering: Allows users to switch between All, Protein, Pre-Workout, Creatine, and Vitamins.
- Interactive Shopping Cart: Slide-out drawer panel where users can add items, update quantities with plus and minus buttons, remove items, and track the total bill automatically.
- Delivery and Checkout Form: Clicking Order Now opens a modal window requesting the customer's full name, phone number, and delivery address.
- Nepali Payment Options: Supports eSewa, Khalti, IME Pay, Mobile Banking, and Cash on Delivery.
- Order Confirmation: Validates required fields and displays a final summary alert showing the customer's order details.
- Responsive Design: Adjusts cleanly across desktop computers, tablets, and mobile screens.

## Detailed Code Breakdown

### 1. HTML Structure (index.html)
- Header and Navigation: Contains the store logo, section links (Home, Products, Why Us), and the live Cart button showing the current item count.
- Hero Banner: Introduces Hamro Supplement Store along with the slogan "Ramro Pani, Sasto Pani" and a Shop Now button.
- Main Product Section: Houses the search input box, category filter buttons, and an empty product grid container populated by JavaScript.
- Cart Drawer and Checkout Modal: Hidden slide-over drawer for cart management and a pop-up form modal for entering delivery details and selecting a payment method.

### 2. Styling and Layout (style.css)
- CSS Variables: Uses root variables for consistent dark slate backgrounds, card surfaces, and bright lime accent colors.
- CSS Grid and Flexbox: Uses Flexbox for the sticky navigation bar and cart item rows, while CSS Grid organizes product cards and payment options into responsive columns.
- Interactive States: Includes smooth hover transitions on buttons and product cards, focus outlines on form inputs, and sliding animations for the cart drawer.

### 3. JavaScript Functionality (script.js)
- Data Storage: Stores all supplement details (id, name, category, price, icon, and description) inside an array of JavaScript objects.
- Dynamic Rendering: The renderProducts function filters the product array based on active category and search text, then builds and injects HTML cards into the page.
- Cart Management: Functions like addToCart, changeQty, and getCartTotal handle adding new items, preventing duplicates by increasing quantity, removing zero-quantity items, and calculating total NPR cost.
- Event Handling: Uses event listeners for live typing in the search bar, category button clicks, opening and closing drawers/modals, and validating the final checkout form submission.

## Technologies Used

- HTML5 for semantic document structure and form validation
- CSS3 for custom styling, layout grids, and responsive media adaptation
- JavaScript (ES6) for DOM manipulation, array filtering, and cart state management

## How to Run the Project

1. Download or create a folder named hamro-supplement-store on your computer.
2. Place index.html, style.css, script.js, and README.md inside that folder.
3. Open the folder in Visual Studio Code.
4. Right-click on index.html and select "Open with Live Server" (if the Live Server extension is installed).
5. Alternatively, open your file explorer and double-click index.html to launch the website directly in Google Chrome, Microsoft Edge, or any modern web browser.

## Future Improvements

- Adding user login and registration pages so customers can save their delivery details.
- Using browser LocalStorage so shopping cart items remain saved even after refreshing the page.
- Adding a dedicated product details view with nutrition facts and customer reviews.