import { useState } from 'react';
import '../style.css';

export default function BgRemove() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResultImage(null);
      setError(null);
    }
  };

  const handleRemoveBackground = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('size', 'auto');
    formData.append('image_file', selectedFile);

    try {
      const response = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': 'EyDi4yQ9KubLy9VZ9qt8pL16',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setResultImage(url);
    } catch (err) {
      setError(err.message || 'Failed to remove background.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (resultImage) {
      const a = document.createElement('a');
      a.href = resultImage;
      a.download = 'removed-bg.png';
      a.click();
    }
  };

  return (
    <div className="page-container bgremove-container">
      <h1 className="text-gradient bgremove-title">Background Remover</h1>
      <p className="bgremove-subtitle">Instantly remove the background from any image.</p>
      
      <div className="glass-panel bgremove-panel">
        
        {error && <div className="alert-error">{error}</div>}

        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="input-premium"
        />

        {preview && !resultImage && !loading && (
          <div className="bgremove-image-group">
            <p className="bgremove-image-title">Original Image</p>
            <img src={preview} alt="Preview" className="bgremove-image" />
          </div>
        )}

        {loading && (
          <div className="spinner"></div>
        )}

        {resultImage && (
          <div className="bgremove-image-group">
            <p className="bgremove-image-title">Result Image</p>
            <img src={resultImage} alt="Result" className="bgremove-result-image" />
          </div>
        )}

        <div className="bgremove-actions">
          <button 
            className="btn-primary" 
            onClick={handleRemoveBackground} 
            disabled={!selectedFile || loading}
          >
            {loading ? 'Processing...' : 'Remove Background'}
          </button>

          {resultImage && (
            <button className="btn-outline" onClick={handleDownload}>
              Download Image
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
