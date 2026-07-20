import { useState } from 'react';

export function usePPDB() {
  const [formData, setFormData] = useState({
    full_name: '',
    nisn: '',
    email: '',        // ✅ TAMBAHKAN INI
    gender: 'L',
    phone: '',
    track: 'ZONASI'
  });

  const [documentFiles, setDocumentFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addDocument = (type, file) => {
    setDocumentFiles(prev => [...prev, { type, file }]);
  };

  const removeDocument = (index) => {
    setDocumentFiles(prev => prev.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setFormData({
      full_name: '',
      nisn: '',
      email: '',        // ✅ TAMBAHKAN INI
      gender: 'L',
      phone: '',
      track: 'ZONASI'
    });
    setDocumentFiles([]);
    setError(null);
  };

  return {
    formData,
    documentFiles,
    loading,
    error,
    setLoading,
    setError,
    updateField,
    addDocument,
    removeDocument,
    resetForm
  };
}