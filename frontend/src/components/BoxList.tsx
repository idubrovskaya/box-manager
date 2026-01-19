import React, { useState } from "react";
import type { Box } from "../types";
import { boxesApi } from "../services/api";

interface BoxListProps {
  boxes: Box[];
  onBoxDeleted: () => void;
}

const BoxList: React.FC<BoxListProps> = ({ boxes, onBoxDeleted }) => {
  const [deletingBoxId, setDeletingBoxId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleDeleteBox = async (boxId: number, boxName: string) => {
    if (!window.confirm(`Удалить коробку "${boxName}" со всеми продуктами?`)) {
      return;
    }

    setDeletingBoxId(boxId);
    setError("");
    setSuccess("");

    try {
      await boxesApi.delete(boxId);

      setSuccess(`Коробка "${boxName}" успешно удалена!`);
      onBoxDeleted();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setDeletingBoxId(null);
    }
  };

  return (
    <div className="card">
      <h2>📦 Коробки с продуктами</h2>

      {error && (
        <div className="error" style={{ marginBottom: "15px" }}>
          {error}
        </div>
      )}
      {success && (
        <div className="success" style={{ marginBottom: "15px" }}>
          {success}
        </div>
      )}

      {boxes.length === 0 ? (
        <div style={{ textAlign: "center", color: "#666", padding: "40px 0" }}>
          Пока нет коробок. Добавьте продукты чтобы создать коробки!
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {boxes.map((box) => (
            <div
              key={box.id}
              className={`box ${box.isFull ? "box-full" : "box-not-full"}`}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: 0,
                      color: box.isFull ? "#4CAF50" : "#2196F3",
                    }}
                  >
                    {box.name} {box.isFull && "✓"}
                  </h3>
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>
                    Продуктов: {box.products.length}/5 • Создана:{" "}
                    {new Date(box.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteBox(box.id, box.name)}
                  className="btn btn-danger"
                  disabled={deletingBoxId === box.id}
                  style={{ padding: "8px 16px", fontSize: "0.9rem" }}
                >
                  {deletingBoxId === box.id ? "Удаление..." : "Удалить"}
                </button>
              </div>

              <div style={{ marginTop: "10px" }}>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "#666",
                    marginBottom: "5px",
                  }}
                >
                  Продукты:
                </div>
                {box.products.length === 0 ? (
                  <div style={{ color: "#999", fontStyle: "italic" }}>
                    Пусто
                  </div>
                ) : (
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {box.products.map((product) => (
                      <span
                        key={product.id}
                        style={{
                          background: "#f0f2f5",
                          padding: "5px 10px",
                          borderRadius: "15px",
                          fontSize: "0.85rem",
                        }}
                      >
                        {product.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BoxList;
