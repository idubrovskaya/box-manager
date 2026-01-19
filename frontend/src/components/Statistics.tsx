import React from "react";
import type { StatisticsProps } from "../types";

const Statistics: React.FC<StatisticsProps> = ({ statistics }) => {
  if (!statistics) {
    return (
      <div className="card">
        <h2>📊 Статистика</h2>
        <div>Загрузка статистики...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>📊 Статистика</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        <div className="stat-item">
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#667eea" }}
          >
            {statistics.uniqueProductsCount}
          </div>
          <div style={{ color: "#666" }}>Уникальных продуктов</div>
        </div>

        <div className="stat-item">
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#764ba2" }}
          >
            {statistics.boxesCount}
          </div>
          <div style={{ color: "#666" }}>Всего коробок</div>
        </div>

        <div className="stat-item">
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#4CAF50" }}
          >
            {statistics.productsInCurrentBox}/5
          </div>
          <div style={{ color: "#666" }}>Продуктов в текущей коробке</div>
        </div>

        <div className="stat-item">
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#2196F3" }}
          >
            {statistics.totalProducts}
          </div>
          <div style={{ color: "#666" }}>Всего продуктов</div>
        </div>
      </div>

      <div
        style={{
          marginTop: "20px",
          paddingTop: "20px",
          borderTop: "1px solid #eee",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#666",
          }}
        >
          <span>
            Заполненные коробки: <strong>{statistics.fullBoxesCount}</strong>
          </span>
          <span>
            Не заполненные: <strong>{statistics.nonFullBoxesCount}</strong>
          </span>
        </div>
      </div>

      <div
        style={{
          marginTop: "15px",
          fontSize: "0.8rem",
          color: "#999",
          textAlign: "center",
        }}
      >
        Обновлено: {new Date(statistics.timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
};

export default Statistics;
