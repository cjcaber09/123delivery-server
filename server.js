import express from 'express';
const app = express();
const PORT = 5000;
import storesRouter from './src/routes/stores.js';
import menuItemsRouter from './src/routes/menu.js';
import loginRouter from './controller/loginController.js';
// Middleware
app.use(express.json());

// Stores
app.use('/api/stores', storesRouter);
// Users (admin, regular user)

// Menu items (name, price, description)
app.use('/api/menus', menuItemsRouter);

// login (store authentication, session management)
app.use('/api/login', loginRouter.loginStore);

// Orders (user, items, total price, status)
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});