import { useState, useEffect } from "react";
import ProductManager from "./components/ProductManager";
import BoxList from "./components/BoxList";
import Statistics from "./components/Statistics";
import ReportGenerator from "./components/ReportGenerator";
import "./App.css";
import type { Box, Product, StatisticsData } from "./types";
import { API_URL } from "./services/api";

function App() {
  const [, setProducts] = useState<Product[]>([]);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [statistics, setStatistics] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [productsRes, boxesRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/boxes`),
        fetch(`${API_URL}/statistics`),
      ]);

      const productsData = await productsRes.json();
      const boxesData = await boxesRes.json();
      const statsData = await statsRes.json();

      setProducts(productsData);
      setBoxes(boxesData);
      setStatistics(statsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleProductAdded = () => {
    fetchData();
  };

  const handleProductDeleted = () => {
    fetchData();
  };

  const handleBoxDeleted = () => {
    fetchData();
  };

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📦 Система управления продуктами с упаковкой в коробки</h1>
      </header>

      <div className="container">
        <div className="left-panel">
          <ProductManager
            onProductAdded={handleProductAdded}
            onProductDeleted={handleProductDeleted}
          />
          <Statistics statistics={statistics} />
        </div>

        <div className="right-panel">
          <BoxList boxes={boxes} onBoxDeleted={handleBoxDeleted} />
          <ReportGenerator />
        </div>
      </div>
    </div>
  );
}

export default App;
