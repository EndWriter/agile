'use client';

import React, { useRef } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../redux/store'; // Ensure these are exported from your store file

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Initialize the store using a ref to persist the instance across renders
  const storeRef = useRef(store);

  return (
    <Provider store={storeRef.current}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
