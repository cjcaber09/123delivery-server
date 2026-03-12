import express from 'express';
const app = express();
const PORT = 5000;

// ✅ All relative paths
import storesRouter from './routes/stores';
import menuItemsRouter from './routes/menu';
import loginRouter from './routes/login';
import usersRouter from './routes/users';
import auth from './middleware/auth';

// Middleware
app.use(express.json());

// Stores
app.use('/api/stores', auth.authenticateToken, storesRouter);
// Users (admin, regular user)

// Menu items (name, price, description)
app.use('/api/menus', menuItemsRouter);

// login (store authentication, session management)
app.use('/api/login', loginRouter);

app.use("/api/user", usersRouter);
// Orders (user, items, total price, status)
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});