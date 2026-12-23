import { useState, useRef, useCallback } from "react";
import API from "../services/api";
import {
  FileUp, Upload, X, FileText, CheckCircle2, AlertCircle,
  Loader2, FileSpreadsheet, Receipt,
} from "lucide-react";

export default function ImportData() {
  const [csvFile, setCsvFile] = useState(null);
  const [csvDragging, setCsvDragging] = useState(false);
  const [csvUploading, setCsvUploading] = useState(false);
  const [csvMessage, setCsvMessage] = useState("");
  const [imported, setImported] = useState(false);
  const csvInputRef = useRef(null);

  const removeCsvFile = () => {
    setCsvFile(null);
    setCsvMessage("");
    setImported(false);
    if (csvInputRef.current) csvInputRef.current.value = "";
  };

  const selectFile = useCallback((file) => {
    if (!file) return;
    setImported(false);
    if (!/\.csv$/i.test(file.name) || !file.size) {
      setCsvFile(null);
      setCsvMessage("Select a non-empty CSV file.");
      return;
    }
    setCsvFile(file);
    setCsvMessage("");
  }, []);

  const handleCsvDrop = (event) => {
    event.preventDefault();
    setCsvDragging(false);
    if (!csvUploading) selectFile(event.dataTransfer.files[0]);
  };

  const uploadCSV = async () => {
    if (!csvFile || csvUploading) return;
    setCsvUploading(true);
    setCsvMessage("");
    setImported(false);
    try {
      const formData = new FormData();
      formData.append("file", csvFile);
      const { data } = await API.post("/import/csv", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      removeCsvFile();
      setImported(true);
      setCsvMessage(Number.isInteger(data.imported)
        ? `Imported ${data.imported} transaction${data.imported === 1 ? "" : "s"}.`
        : "Transactions imported.");
    } catch (error) {
      setCsvMessage(error.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setCsvUploading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-title">
        <div>
          <h2>Import transactions</h2>
          <p>Use sample data when trying the public demo.</p>
        </div>
      </div>
      <div className="import-grid">
        <div className="import-card glass">
          <div className="import-card-header">
            <div className="import-icon csv"><FileSpreadsheet size={24} /></div>
            <div>
              <h3>CSV import</h3>
              <p className="import-subtitle">Include title, amount and type (income or expense).</p>
            </div>
          </div>
          <input
            type="file" accept=".csv" hidden ref={csvInputRef} disabled={csvUploading}
            onChange={(event) => {
              selectFile(event.target.files[0]);
              event.target.value = "";
            }}
          />
          <div
            className={`drop-zone ${csvDragging ? "dragging" : ""} ${csvFile ? "has-file" : ""}`}
            onDragOver={(event) => { event.preventDefault(); if (!csvUploading) setCsvDragging(true); }}
            onDragLeave={() => setCsvDragging(false)}
            onDrop={handleCsvDrop}
          >
            {csvFile ? (
              <div className="file-preview">
                <div className="file-preview-icon"><FileText size={32} /></div>
                <div className="file-preview-info">
                  <p className="file-name">{csvFile.name}</p>
                  <p className="file-size">{Math.ceil(csvFile.size / 1024)} KB</p>
                </div>
                <button type="button" aria-label="Remove CSV" className="file-remove"
                  onClick={removeCsvFile} disabled={csvUploading}><X size={18} /></button>
              </div>
            ) : (
              <button type="button" className="drop-zone-content"
                style={{ width: "100%", background: "transparent", border: 0, cursor: "pointer" }}
                onClick={() => csvInputRef.current?.click()} disabled={csvUploading}>
                <span className="drop-zone-icon"><Upload size={40} /></span>
                <span className="drop-zone-title">Drop a CSV here or <span>browse</span></span>
              </button>
            )}
          </div>
          <button type="button" className={`upload-btn ${!csvFile ? "disabled" : ""}`}
            onClick={uploadCSV} disabled={!csvFile || csvUploading}>
            {csvUploading ? <Loader2 size={18} className="spin" /> : <FileUp size={18} />}
            {csvUploading ? "Importing…" : "Import CSV"}
          </button>
          {csvMessage && (
            <div role="status" className={`message-box ${imported ? "success" : "error"}`}>
              {imported ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{csvMessage}</span>
            </div>
          )}
        </div>

        <section className="import-card glass" aria-labelledby="sample-title">
          <div className="import-card-header">
            <div className="import-icon ocr"><Receipt size={24} /></div>
            <div>
              <h3 id="sample-title">Sample receipt</h3>
              <p className="import-subtitle">This fixed example is for illustration only. Receipt scanning is unavailable.</p>
            </div>
          </div>
          <div className="ocr-text-section">
            <div className="ocr-section-title">Café receipt · Food</div>
            <div className="ocr-text-lines">
              <div className="ocr-line"><span className="line-text">Café latte</span><span>₹180</span></div>
              <div className="ocr-line"><span className="line-text">GST</span><span>₹9</span></div>
              <div className="ocr-line"><strong className="line-text">Total</strong><strong>₹189</strong></div>
            </div>
          </div>
          <p className="import-subtitle">To record an expense, add it in Transactions or import a CSV.</p>
        </section>
      </div>
    </div>
  );
}
