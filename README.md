# Shopping Cart App with React Router

A modern, responsive shopping cart application built with ReactJS, React Router, and Tailwind CSS. This application fetches products from the Fake Store API and provides a complete shopping experience with add-to-cart functionality, cart management, and pricing calculations.

## 🚀 Features

### Product Page
- **API Integration**: Fetches real product data from [Fake Store API](https://fakestoreapi.com/)
- **Product Display**: Shows product image, title, price, description, category, and ratings
- **Category Filtering**: Filter products by category with dynamic counts
- **Responsive Grid Layout**: Automatically adjusts to different screen sizes (1-4 columns)
- **Add/Remove from Cart**: Toggle products in cart with visual feedback
- **Loading & Error States**: User-friendly loading spinner and error messages

### Cart Page
- **Cart Management**: View all items added to the cart
- **Quantity Controls**: Increase/decrease quantity for each item
- **Item Total**: Display total price for each item based on quantity
- **Remove Items**: Remove individual items from cart
- **Dynamic Pricing**: 
  - Subtotal calculation
  - 10% discount applied automatically
  - Final price with discount
- **Empty Cart State**: Friendly message when cart is empty
- **Persistent Storage**: Cart data saved to localStorage

### Navigation
- **React Router**: Seamless navigation between pages
- **Navbar**: Sticky navigation with cart item count badge
- **Responsive Design**: Mobile-friendly navigation

## 🛠️ Tech Stack

- **ReactJS** (v18.2.0) - UI library
- **React Router DOM** (v6.20.0) - Client-side routing
- **Tailwind CSS** (v3.3.6) - Utility-first CSS framework
- **Vite** (v5.0.8) - Build tool and dev server
- **JavaScript (ES6+)** - Programming language

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager

## 🔧 Installation & Setup

### Option 1: If you can run npm/npx

1. **Clone or navigate to the project directory**
   ```bash
   cd "Router task"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will run at `http://localhost:5173` (or another port shown in terminal)

### Option 2: If PowerShell execution is restricted

Since your PowerShell execution policy is restricted, you have two options:

**A. Temporarily allow script execution (Run PowerShell as Administrator):**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then proceed with Option 1 above.

**B. Use Command Prompt instead:**
1. Open Command Prompt (cmd.exe)
2. Navigate to project directory
3. Run `npm install`
4. Run `npm run dev`

## 📁 Project Structure

```
Router task/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with cart badge
│   │   ├── ProductCard.jsx     # Individual product card
│   │   └── CartItem.jsx        # Cart item with quantity controls
│   ├── context/
│   │   └── CartContext.jsx     # Global cart state management
│   ├── pages/
│   │   ├── Products.jsx        # Main products page
│   │   └── Cart.jsx            # Shopping cart page
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # App entry point
│   └── index.css               # Tailwind CSS imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎯 How to Use

### Shopping for Products
1. **Browse Products**: View all products on the main page
2. **Filter by Category**: Click category buttons to filter products
3. **Add to Cart**: Click "Add to Cart" button on any product
4. **View Cart Badge**: See cart count update in navbar

### Managing Your Cart
1. **Navigate to Cart**: Click "Cart" in navbar
2. **Adjust Quantities**: Use +/- buttons to change item quantities
3. **Remove Items**: Click "Remove from Cart" to delete items
4. **View Pricing**: 
   - See individual item totals
   - View subtotal, discount, and final price
5. **Continue Shopping**: Click "Continue Shopping" or "Products" to browse more

## 💡 Key Features Explained

### Context API for State Management
The app uses React Context API to manage cart state globally, making it accessible from any component without prop drilling.

### LocalStorage Persistence
Cart data is automatically saved to browser's localStorage, so your cart persists even after page refreshes.

### Responsive Design
Built with Tailwind CSS, the app looks great on all devices:
- Mobile: Single column layout
- Tablet: 2-3 columns
- Desktop: 4 columns

### Dynamic Calculations
- Item totals update automatically when quantity changes
- 10% discount applied to subtotal
- Final price recalculated in real-time

## 🔍 API Reference

**Fake Store API Endpoint:**
- `GET https://fakestoreapi.com/products` - Fetches all products

**Product Object Structure:**
```javascript
{
  id: number,
  title: string,
  price: number,
  description: string,
  category: string,
  image: string,
  rating: {
    rate: number,
    count: number
  }
}
```

## 🎨 Customization

### Modify Discount Percentage
In `src/pages/Cart.jsx`, change line 11:
```javascript
const discount = subtotal * 0.10; // Change 0.10 to desired percentage
```

### Change Color Scheme
Edit `tailwind.config.js` to customize colors:
```javascript
theme: {
  extend: {
    colors: {
      // Add custom colors
    }
  }
}
```

## 📱 Screenshots & Features

### Products Page
- Grid layout with product cards
- Category filtering
- Add to cart buttons
- Product ratings and details

### Cart Page
- List of cart items
- Quantity controls
- Order summary sidebar
- Discount calculation
- Empty cart state

## 🐛 Troubleshooting

**Issue: npm/npx not working in PowerShell**
- Solution: Use Command Prompt or change execution policy

**Issue: Port already in use**
- Solution: Vite will automatically use next available port

**Issue: Products not loading**
- Solution: Check internet connection (API requires internet)

## 📝 Code Quality

- **Clean Code**: Well-organized component structure
- **Readable**: Descriptive variable and function names
- **Documented**: Comments explaining key functionality
- **Modular**: Reusable components
- **Best Practices**: React hooks, Context API, proper state management

## 🚀 Build for Production

To create a production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Developer Notes

- Built with Vite for fast development experience
- Uses functional components and React Hooks
- State management with Context API
- Responsive design with Tailwind CSS
- Clean, maintainable code structure

## 🔗 Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Fake Store API](https://fakestoreapi.com/)
- [Vite Documentation](https://vitejs.dev/)

---

**Happy Shopping! 🛍️**
