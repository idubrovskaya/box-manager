import React, { useState } from "react";

const ReportGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleDownloadReport = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:3000/reports/download");

      if (!response.ok) {
        throw new Error("Ошибка при генерации отчета");
      }

      const contentDisposition = response.headers.get("content-disposition");
      let filename = "box-manager-report.json";

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setSuccess("Отчет успешно скачан!");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewReport = async () => {
    try {
      const response = await fetch("http://localhost:3000/reports");
      const data = await response.json();

      const newWindow = window.open();
      if (newWindow) {
        newWindow.document.write(`
          <html>
            <head>
              <title>JSON отчет</title>
              <style>
                body { font-family: monospace; padding: 20px; background: #f5f5f5; }
                pre { background: white; padding: 20px; border-radius: 5px; border: 1px solid #ddd; }
              </style>
            </head>
            <body>
              <h2>JSON отчет системы</h2>
              <pre>${JSON.stringify(data, null, 2)}</pre>
              <button onclick="window.close()">Закрыть</button>
            </body>
          </html>
        `);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>📄 Генерация отчетов</h2>

      <div style={{ marginBottom: "20px" }}>
        <p style={{ color: "#666", marginBottom: "15px" }}>
          Сгенерируйте отчет в формате JSON со всеми коробками и продуктами.
        </p>
      </div>

      <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
        <button
          onClick={handleDownloadReport}
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? "Генерация..." : "📥 Скачать отчет (JSON файл)"}
        </button>

        <button
          onClick={handleViewReport}
          className="btn"
          style={{ background: "#e1e5e9", color: "#333" }}
        >
          👁️ Посмотреть отчет
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div
        style={{
          marginTop: "20px",
          paddingTop: "20px",
          borderTop: "1px solid #eee",
        }}
      >
        <h3 style={{ fontSize: "1rem", marginBottom: "10px" }}>
          Что содержит отчет:
        </h3>
        <ul style={{ color: "#666", paddingLeft: "20px" }}>
          <li>Дата начала работы системы</li>
          <li>Дата генерации отчета</li>
          <li>Список всех коробок</li>
          <li>Названия продуктов в каждой коробке</li>
        </ul>
      </div>
    </div>
  );
};

export default ReportGenerator;
