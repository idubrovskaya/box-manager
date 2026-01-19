import React, { useState } from "react";
import { productsApi } from "../services/api";

interface ProductManagerProps {
  onProductAdded: () => void;
  onProductDeleted: () => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({
  onProductAdded,
  onProductDeleted,
}) => {
  const [productName, setProductName] = useState("");
  const [deleteProductName, setDeleteProductName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) {
      setError("Введите название продукта");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await productsApi.create(productName);
      setSuccess(`Продукт "${productName}" успешно добавлен!`);
      setProductName("");
      onProductAdded();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteProductName.trim()) {
      setError("Введите название продукта для удаления");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const products = await productsApi.getAll();

      const productToDelete = products.find(
        (p: any) => p.name.toLowerCase() === deleteProductName.toLowerCase(),
      );

      if (!productToDelete) {
        throw new Error(`Продукт "${deleteProductName}" не найден`);
      }

      await productsApi.deleteById(productToDelete.id);

      setSuccess(`Продукт "${deleteProductName}" успешно удален!`);
      setDeleteProductName("");
      onProductDeleted();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="card">
      <h2>📝 Добавление продуктов</h2>

      <form onSubmit={handleAddProduct}>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Введите название продукта"
            className="input"
            disabled={loading}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Добавление..." : "Добавить продукт"}
        </button>
      </form>

      <div
        style={{
          margin: "30px 0",
          borderTop: "1px solid #eee",
          paddingTop: "30px",
        }}
      >
        <h3>🗑️ Удаление продукта</h3>
        <form onSubmit={handleDeleteProduct}>
          <div style={{ marginBottom: "15px" }}>
            <input
              type="text"
              value={deleteProductName}
              onChange={(e) => setDeleteProductName(e.target.value)}
              placeholder="Введите название продукта для удаления"
              className="input"
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn btn-danger" disabled={loading}>
            {loading ? "Удаление..." : "Удалить продукт"}
          </button>
        </form>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
    </div>
  );
};

export default ProductManager;
