# 🐟 Raheela OceanHarvest — Fresh Fish Website

A modern, responsive seafood and fresh fish business website built with **HTML, CSS, and JavaScript**.

The website provides customers with an attractive way to explore fresh fish products, learn about the business, and submit an order request through an interactive contact/order form.

## 🌊 Project Overview

**Raheela OceanHarvest** is a front-end website designed for a fresh fish and seafood business.

The website focuses on:

* 🐟 Fresh fish and seafood products
* 🌊 Clean and modern ocean-inspired design
* 📱 Responsive layout for desktop and mobile devices
* 🛒 Customer order request form
* 📞 Business contact information
* ✨ Smooth scrolling navigation
* 💬 Interactive order confirmation
* 📌 Sticky navigation header

This project is built entirely on the front end and does not currently use a backend or database.

---

## ✨ Features

### 🏠 Hero Section

The homepage includes an attractive hero section with:

* Ocean/seafood background image
* Dark overlay for improved readability
* Business introduction
* Call-to-action buttons
* Responsive typography

### 🐟 Product Section

The product section displays available fish/seafood products in responsive cards.

Each product card can contain:

* Product image
* Product name
* Product description
* Price
* Order/action button

The product grid automatically adapts to different screen sizes.

### ℹ️ About Section

The About section introduces the business and highlights important features such as:

* Fresh and quality seafood
* Reliable service
* Quality-focused sourcing
* Customer satisfaction

### 📋 Interactive Order Form

Customers can submit an order request using the form.

The JavaScript functionality:

1. Prevents the default form submission.
2. Reads the customer's information.
3. Gets the selected fish/product.
4. Displays a confirmation message.
5. Resets the form after submission.

> **Note:** The current form is front-end only. Submitted information is not stored in a database or sent to a server.

### 📱 Responsive Design

The website uses CSS Grid, Flexbox, and media queries to provide a responsive experience across:

* 💻 Desktop
* 💻 Laptop
* 📱 Tablet
* 📱 Mobile

### 🧭 Smooth Navigation

Navigation links use JavaScript to smoothly scroll to different sections of the page.

### 📌 Sticky Header

The navigation header remains visible while scrolling.

JavaScript also dynamically changes the header shadow when the user scrolls down the page.

---

## 🛠️ Technologies Used

| Technology       | Purpose                               |
| ---------------- | ------------------------------------- |
| **HTML5**        | Website structure                     |
| **CSS3**         | Styling and responsive design         |
| **JavaScript**   | Interactivity and user interactions   |
| **Google Fonts** | Poppins & Playfair Display typography |
| **Unsplash**     | Hero/background imagery               |

---

## 📂 Project Structure

```text
my_fish_website/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

If your project contains additional assets, you can organize them like this:

```text
my_fish_website/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── ...
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/qasimsaif3436-cyber/my_fish_website.git
```

### 2. Open the project

```bash
cd my_fish_website
```

### 3. Run the website

Because this is a static website, no backend or package installation is required.

Simply open:

```text
index.html
```

in your browser.

For the best development experience, you can also use the **Live Server** extension in Visual Studio Code.

---

## 🎨 Design

The website uses a clean, professional color palette inspired by the ocean and seafood industry.

### Main Colors

* 🔵 **Primary Blue:** `#0284c7`
* 🌑 **Dark Navy:** `#0f172a`
* ⚪ **Background:** `#f8fafc`
* 🔲 **Border:** `#e2e8f0`

### Fonts

* **Poppins** — body text and UI
* **Playfair Display** — headings

The combination provides a modern interface while maintaining a premium and trustworthy appearance.

---

## ⚙️ JavaScript Functionality

The project JavaScript provides three main interactive features.

### 1. Order Form Submission

```javascript
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Process order request
});
```

The form displays a confirmation message after submission and resets the input fields.

### 2. Smooth Scrolling

Navigation links automatically scroll smoothly to the corresponding section:

```javascript
targetElement.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
});
```

### 3. Dynamic Header Shadow

The navigation header receives a stronger shadow when the user scrolls down the page, improving visual separation from the content.

---

## 📱 Responsive Breakpoint

The website includes a responsive breakpoint at:

```css
@media (max-width: 768px)
```

At smaller screen sizes:

* Two-column layouts become single-column layouts.
* Navigation links are hidden.
* Hero heading size is reduced.
* Content adapts to mobile screen widths.

---

## 🔮 Future Improvements

The project can be expanded with additional functionality such as:

* 🔐 Customer authentication
* 🛒 Shopping cart
* 💳 Online payment integration
* 🗄️ Backend database
* 📦 Order management system
* 📧 Email notifications
* 📱 Mobile navigation menu
* 🔍 Product search and filtering
* ⭐ Customer reviews
* 🖼️ Product image gallery
* 📊 Admin dashboard
* 🌐 Deployment with a custom domain

---

## 🔒 Current Limitations

This is currently a **front-end project**.

The order form does not send information to a real server or database. The confirmation is generated using JavaScript's `alert()` function.

For a production website, the form should be connected to a backend/API and appropriate security and validation should be implemented.

---

## 👨‍💻 Author

**Qasim Saif**

GitHub:
https://github.com/qasimsaif3436-cyber

---

## 📄 License

This project is available for educational and personal use.

If you plan to use it commercially, make sure you have permission for any third-party images, fonts, icons, or other assets included in the project.

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub!

**Repository:**
https://github.com/qasimsaif3436-cyber/my_fish_website

---

### 🐟 Raheela OceanHarvest

*Freshness from the ocean, delivered with quality.*
