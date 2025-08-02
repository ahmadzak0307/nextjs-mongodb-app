# ShopMax - Amazon-like E-commerce Platform

A modern, full-featured e-commerce website built with Next.js, featuring a design and functionality similar to Amazon.

## 🚀 Features

### Core E-commerce Features
- **Product Catalog**: Browse products with categories, search, and filters
- **Product Details**: Detailed product pages with image galleries, reviews, and specifications
- **Shopping Cart**: Add/remove items, quantity management, and cart persistence
- **Checkout Process**: Multi-step checkout with shipping and payment forms
- **Responsive Design**: Mobile-first design that works on all devices

### User Experience
- **Modern UI**: Clean, professional design with smooth animations
- **Search & Filter**: Advanced product filtering by category, price, and ratings
- **Product Reviews**: Star ratings and customer reviews
- **Wishlist**: Save products for later
- **Prime Badges**: Special product badges for premium items
- **Price Comparison**: Original vs. sale prices with discount percentages

### Technical Features
- **Next.js 12**: React framework with server-side rendering
- **MongoDB**: Database for product and user data
- **Authentication**: User registration and login system
- **Image Optimization**: Optimized product images with lazy loading
- **SEO Optimized**: Meta tags and structured data for search engines

## 📁 Project Structure

```
├── pages/
│   ├── index.jsx              # Homepage with featured products
│   ├── products.jsx           # Product listing with filters
│   ├── product/[id].jsx       # Individual product details
│   ├── cart.jsx              # Shopping cart management
│   ├── checkout.jsx          # Checkout process
│   └── api/                  # API routes
├── components/
│   ├── Footer/               # Footer component
│   └── ...                   # Other reusable components
├── page-components/
│   └── Index/               # Homepage components
└── public/                  # Static assets
```

## 🛠️ Technologies Used

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: Passport.js
- **UI Components**: Heroicons, Framer Motion
- **Carousel**: React Slick
- **Image Gallery**: React Image Gallery

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopmax-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_secret_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages Overview

### Homepage (`/`)
- Hero banner with product carousel
- Featured products grid
- Category navigation
- Search functionality
- Shopping cart preview

### Products (`/products`)
- Product grid with filtering
- Search by name or brand
- Category filtering
- Price range slider
- Sort by price, rating, reviews
- Responsive product cards

### Product Details (`/product/[id]`)
- Product image gallery
- Detailed product information
- Customer reviews and ratings
- Color/size selection
- Quantity selector
- Add to cart functionality
- Related products

### Shopping Cart (`/cart`)
- Cart item management
- Quantity adjustments
- Remove items
- Price calculations
- Free shipping threshold
- Proceed to checkout

### Checkout (`/checkout`)
- Multi-step checkout process
- Shipping information form
- Payment method selection
- Order review
- Order confirmation

## 🎨 Design Features

- **Amazon-inspired Design**: Familiar layout and color scheme
- **Responsive Grid**: Adapts to different screen sizes
- **Smooth Animations**: Framer Motion for enhanced UX
- **Professional Typography**: Clean, readable fonts
- **Consistent Spacing**: Well-organized layout with proper spacing
- **Interactive Elements**: Hover effects and transitions

## 🔧 Customization

### Adding New Products
1. Add product data to the products array
2. Include required fields: id, name, price, image, category
3. Optional fields: originalPrice, rating, reviews, isPrime, brand

### Styling
- Uses Tailwind CSS for styling
- Custom colors defined in `tailwind.config.js`
- Component-specific styles in individual files

### Database Integration
- MongoDB schemas for products, users, orders
- API routes for CRUD operations
- Authentication middleware

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Images and components loaded on demand
- **Caching**: Static generation for product pages
- **CDN Ready**: Optimized for content delivery networks

## 🔒 Security Features

- **Input Validation**: Form validation and sanitization
- **Authentication**: Secure user authentication
- **Payment Security**: Secure payment processing
- **HTTPS Ready**: Configured for secure connections

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Static site deployment
- **AWS**: Full-stack deployment
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from Amazon
- Icons from Heroicons
- Images from Unsplash
- Community contributors and feedback

---

**ShopMax** - Your one-stop destination for all your shopping needs! 🛒✨
