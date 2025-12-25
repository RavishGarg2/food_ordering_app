import { configureStore, combineReducers } from '@reduxjs/toolkit';
import cartSlice from './slices/cartSlice';
import languageSlice from './slices/languageSlice';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1️⃣ Persist config
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['language', 'cart'], // slices you want to persist
};

// 2️⃣ Combine reducers
const rootReducer = combineReducers({
  cart: cartSlice,
  language: languageSlice,
});

// 3️⃣ Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4️⃣ Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 5️⃣ Create persistor
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
