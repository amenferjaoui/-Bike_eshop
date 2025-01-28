# Bike Shop E-commerce Application

A modern e-commerce application built with Angular for selling bikes and accessories.

## Features

### Product Catalog
- Display of bikes and accessories with filtering options
- Search functionality across all products (searches through names and descriptions)
- Category-based filtering for bikes
- Price range filtering for all products
- Toggle view between bikes and accessories

### Shopping Cart
- Add bikes and accessories to cart
- Remove items from cart
- Persistent cart data across page refreshes using localStorage
- Real-time cart updates with notifications

### Notification System
- Display notifications for cart actions
- Success notifications when adding/removing items
- Positioned in the center of the header

### Layout & Navigation
- Responsive header with navigation links
- Footer with contact information
- Clean, modern UI design
- Proper spacing and layout structure

## Technical Details

### Components
- `AppComponent`: Main application shell
- `HeaderComponent`: Navigation and cart summary
- `CatalogComponent`: Product listing and filtering
- `CartComponent`: Shopping cart management
- `NotificationComponent`: Toast notifications
- `FooterComponent`: Site footer
- `ContactComponent`: Contact information

### Services
- `ProductService`: Handles product data fetching
- `CartService`: Manages cart operations and persistence
- `NotificationService`: Manages toast notifications

### Models
- `Bike`: Bike product model
- `Accessory`: Accessory product model

### Data Storage
- Products loaded from JSON files
- Cart data persisted in localStorage
- Reactive state management using RxJS

## Getting Started
0. Make sure you are inside the project's folder ( /eshop )
```bash
cd bike_eshop-main
```

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
ng serve
```

3. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── cart/
│   │   ├── catalog/
│   │   ├── contact/
│   │   ├── footer/
│   │   ├── header/
│   │   └── notification/
│   ├── models/
│   │   ├── bike.ts
│   │   └── accessory.ts
│   ├── services/
│   │   ├── cart.service.ts
│   │   ├── notification.service.ts
│   │   └── product.service.ts
│   └── app.component.ts
└── public/
    ├── bikes.json
    └── accessories.json
```

## Styling

- Global styles in `styles.css`
- Component-specific styles in respective `.css` files
- Flexbox layout system
- Responsive design principles
- Consistent color scheme and typography

## Future Enhancements

- User authentication
- Checkout process
- Order history
- Product reviews
- Advanced filtering options
- Wishlist functionality
