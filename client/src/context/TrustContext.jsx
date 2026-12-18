import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client.js';

const TrustContext = createContext({
  trust: null,
  loading: true,
  storageMode: 'loading',
});

export function TrustProvider({ children }) {
  const [trust, setTrust] = useState(null);
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState('loading');

  useEffect(() => {
    let active = true;
    api
      .getTrust()
      .then((res) => {
        if (!active) return;
        setTrust(res.data);
        setStorageMode(res.storage || 'api');
      })
      .catch(() => {
        if (!active) return;
        setStorageMode('offline');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <TrustContext.Provider value={{ trust, loading, storageMode }}>
      {children}
    </TrustContext.Provider>
  );
}

export function useTrust() {
  return useContext(TrustContext);
}
