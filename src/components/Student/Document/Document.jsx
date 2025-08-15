import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Document.css';
import { CircularProgress } from '@mui/material';

const Document = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState({
    photograph: null,
    signature: null,
    marksheet10th: null,
    marksheet12th: null,
    domicile: null,
    income: null,
    category: null,
    admissionProof: null,
    feeStructure: null,
    undertaking: null
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [declarationChecked, setDeclarationChecked] = useState(false);

  const handleFileChange = (e) => {
    setFiles({
      ...files,
      [e.target.name]: e.target.files[0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required files
    const requiredFields = [
      'photograph', 'signature', 'marksheet10th', 
      'marksheet12th', 'domicile', 'income',
      'admissionProof', 'feeStructure', 'undertaking'
    ];
    
    for (const field of requiredFields) {
      if (!files[field]) {
        setError(`Please upload ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return;
      }
    }

    if (!declarationChecked) {
      setError('Please accept the declaration');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      
      // Append all files
      Object.entries(files).forEach(([key, file]) => {
        if (file) formData.append(key, file);
      });

      // Append metadata
      formData.append('uploadDate', new Date().toISOString());

      const response = await fetch("http://localhost:5000/api/application/documents", {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Upload failed');
      }

      alert('Documents uploaded successfully!');
      navigate('/status'); // Redirect to status page after upload
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="document-upload-container">
      <h1 className="document-upload-title">DOCUMENT UPLOAD</h1>
      <div className="title-line"></div>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form className="document-upload-form" onSubmit={handleSubmit}>
        {/* File inputs with proper name attributes */}
        <label>Passport-sized Photograph <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="photograph"
          accept="image/*" 
          onChange={handleFileChange}
          required 
        />

        <label>Scanned Signature <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="signature"
          accept="image/*" 
          onChange={handleFileChange}
          required 
        />

        <label>10th Marksheet <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="marksheet10th"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>12th Marksheet <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="marksheet12th"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>Domicile Certificate <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="domicile"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>Income Certificate <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="income"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>Category Certificate</label>
        <input 
          type="file" 
          name="category"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
        />

        <label>Proof of Admission <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="admissionProof"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>Fee Structure <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="feeStructure"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <label>Scholarship Undertaking <span className="mandatory">*</span></label>
        <input 
          type="file" 
          name="undertaking"
          accept=".pdf,.jpg,.png" 
          onChange={handleFileChange}
          required 
        />

        <div className="declaration">
          <p>All fields marked with * are mandatory.</p>
          <label>
            <input 
              type="checkbox" 
              checked={declarationChecked}
              onChange={(e) => setDeclarationChecked(e.target.checked)}
              required 
            />
            I hereby declare that the documents uploaded by me are true, authentic, and valid to the best of my knowledge. I understand that providing false or forged documents may result in disqualification or legal action as per the governing rules.
          </label>
        </div>

        <button type="submit" disabled={uploading}>
          {uploading ? (
            <>
              <CircularProgress size={20} style={{ marginRight: '10px' }} />
              Uploading...
            </>
          ) : (
            'Upload Documents'
          )}
        </button>
      </form>
    </div>
  );
};

export default Document;