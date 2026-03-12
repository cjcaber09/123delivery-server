import storeMock from './mock/stores';
import storeContactsMock from './mock/store_contacts';
import usersMock from './mock/users';
import orders from './mock/orders';

const initializeDatabase = async () => {
    try {
        await storeMock.initializeDatabase();
        await usersMock.initializeDatabase();
        await storeContactsMock.initializeDatabase();
        console.log('Database initialized with mock data');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

// ✅ wrap in async IIFE instead of top-level await
(async () => {
    await initializeDatabase();
    process.exit(0);
})();