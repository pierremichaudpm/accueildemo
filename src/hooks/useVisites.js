import { useState, useEffect } from 'react';
import * as STATIC from '../data/static-data';

export function useVisites() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    // Demo mode — static data only
    setData(STATIC);
    setIsLive(false);
    setLoading(false);
  }, []);

  return { data, loading, isLive };
}
