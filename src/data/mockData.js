export const generateMonthlyData = () => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return months.map((month) => ({
    month,
    revenue: Math.floor(Math.random() * 50000) + 30000,
    expenses: Math.floor(Math.random() * 30000) + 15000,
    profit: Math.floor(Math.random() * 20000) + 10000,
  }));
};

export const generateCategoryData = () => {
  return [
    { name: "Product A", value: 400, fill: "#8884d8" },
    { name: "Product B", value: 300, fill: "#83a6ed" },
    { name: "Product C", value: 200, fill: "#8dd1e1" },
    { name: "Product D", value: 278, fill: "#82ca9d" },
    { name: "Product E", value: 189, fill: "#a4de6c" },
  ];
};

export const generateDailyData = () => {
  return Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    users: Math.floor(Math.random() * 1000) + 500,
    sessions: Math.floor(Math.random() * 2000) + 1000,
  }));
};
