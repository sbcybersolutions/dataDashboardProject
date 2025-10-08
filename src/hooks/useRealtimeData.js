import { useState, useEffect } from "react";

export const useRealtimeData = (initialData, updateInterval = 3000) => {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) =>
        prevData.map((item) => ({
          ...item,
          revenue: Math.floor(Math.random() * 50000) + 30000,
          expenses: Math.floor(Math.random() * 30000) + 15000,
          profit: Math.floor(Math.random() * 20000) + 10000,
        }))
      );
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  return data;
};
