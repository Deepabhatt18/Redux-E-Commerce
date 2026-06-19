# Redux E-Commerce App

A fully responsive E-Commerce Single Page Application (SPA) built with React and Redux Toolkit for advanced global state management.

---

## Live Demo

> https://redux-e-commerce-olive.vercel.app/

---

## Screenshots

> Add screenshots here after deployment
> Example:
> ![Home Page](![alt text](image.png))


---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Redux Toolkit | Global State Management |
| react-redux | React-Redux binding |
| FakeStore API | Real product data |
| Vite | Build tool |
| CSS3 | Styling & Responsiveness |

---

## Project Structure
src/

├── main.jsx              # Entry point — Provider wrap

├── App.jsx               # Root component

├── App.css               # Global styles

├── index.css             # Base styles

│

├── store/

│   ├── store.js          # configureStore — Global store

│   ├── cartSlice.js      # Cart state — addItem, removeItem

│   ├── filterSlice.js    # Filter state — setCategory, setPriceRange, resetFilters

│   ├── favoritesSlice.js # Favorites state — addFavorite, removeFavorite

│   └── productSlice.js   # Products — createAsyncThunk API fetch

│

├── components/

│   ├── ProductGrid.jsx   # Product listing with filter sync

│   ├── ProductCard.jsx   # Single product card

│   ├── SidebarFilter.jsx # Category + Price filter UI

│   ├── Cart.jsx          # Cart with total & checkout

│   └── Favorites.jsx     # Saved favorites list

│

└── data/

└── products.js       # (Replaced by API)
---

## Phase 1 — Global Store (P0)

### What was implemented
- Integrated Redux Toolkit and react-redux into the application
- Created a Global Store using `configureStore()`
- Wrapped the entire app with `<Provider store={store}>` in `main.jsx`
- Built `cartSlice.js` with `addItem` and `removeItem` reducers
- Cart state is managed entirely via Redux — no Context API used

### Key files
- `src/store/store.js`
- `src/store/cartSlice.js`
- `src/main.jsx`

### Code snippet
```js
// store.js
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filterReducer,
    favorites: favoritesReducer,
    products: productReducer,
  },
});
```

---

## Phase 2 — Complex Filtering & State Sync (P1)

### What was implemented
- Built a multifaceted sidebar filter with Category dropdown and Price Range slider
- Created `filterSlice.js` with `setCategory`, `setPriceRange`, and `resetFilters` actions
- `ProductGrid` reads filter state via `useSelector` and instantly re-renders on every filter change
- Reset Filters button resets all filters to default state via `resetFilters` action

### Key files
- `src/store/filterSlice.js`
- `src/components/SidebarFilter.jsx`
- `src/components/ProductGrid.jsx`

### Code snippet
```js
// filterSlice.js
resetFilters: (state) => {
  state.category = 'all';
  state.minPrice = 0;
  state.maxPrice = 1000;
},
```

---

## Features

- Real product data from FakeStore API
- Global cart management via Redux
- Category and price range filtering
- Favorites system with heart toggle
- Loading spinner during API fetch
- Fully responsive — Desktop, Tablet, Mobile
- Reset filters functionality

---

## How to Run

```bash
# Clone the repo
git clone https://github.com/your-username/project10-deepabhatt

# Install dependencies
npm install

# Run dev server
npm run dev
```

App will run on `http://localhost:5173`

---

## API Used

**FakeStore API** — `https://fakestoreapi.com/products`
- Free, no auth required
- Returns real product data with images, prices, categories

---

## State Architecture
Global Store

├── cart       → items[], addItem, removeItem

├── filters    → category, minPrice, maxPrice, resetFilters

├── favorites  → items[], addFavorite, removeFavorite

└── products   → items[], loading, error (fetched from API)
---

## Developer

**Deepa Bhatt**
Project: project10-deepabhatt
Track: Frontend Specialist — Advanced State Architecture