
import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Loader2, Info } from 'lucide-react';

const DocumentLibrary: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const categories = [
    { id: 'clinical_notes', label: 'Clinical Notes', workflow: 'Prior Auth Review' },
    { id: 'payer_correspondence', label: 'Payer Correspondence', workflow: 'Communication Response' },
    { id: 'medical_necessity', label: 'Letter of Medical Necessity', workflow: 'Appeals Workflow' },
    { id: 'id_documents', label: 'Identity Documents', workflow: 'Profile Verification' },
    { id: 'other', label: 'Other Support Documentation', workflow: 'Manual Review' }
  ];

  const handleUpload = () => {
    if (!selectedCategory) return;
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Document Library</h1>
        <p className="text-slate-500 mt-2">Upload and categorize documents for specialized agent processing.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-none shadow-sm overflow-hidden p-8">
        <div className="max-w-xl space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400">Select Document Category</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border p-4 rounded-none bg-slate-50 text-slate-900 font-bold outline-none focus:border-black transition-colors"
            >
              <option value="">Choose a category...</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
            {selectedCategory && (
              <div className="flex items-center space-x-2 text-[10px] text-indigo-600 font-black uppercase tracking-tighter mt-1 bg-indigo-50 px-2 py-1 inline-block">
                <Info className="w-3 h-3" />
                <span>Triggers Workflow: {categories.find(c => c.id === selectedCategory)?.workflow}</span>
              </div>
            )}
          </div>

          <div className="border-2 border-dashed border-slate-200 p-12 text-center bg-slate-50 hover:border-black transition-all cursor-pointer group">
            <Upload className="w-10 h-10 mx-auto text-slate-300 mb-4 group-hover:text-black transition-colors" />
            <p className="font-bold text-slate-900">Drag or click to upload files</p>
            <p className="text-xs text-slate-400 mt-2">PDF, JPG, or PNG up to 20MB</p>
          </div>

          <button 
            onClick={handleUpload}
            disabled={!selectedCategory || isUploading}
            className="w-full bg-black text-white p-4 font-bold flex items-center justify-center disabled:bg-slate-100 disabled:text-slate-400 transition-all shadow-xl active:scale-95"
          >
            {isUploading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <FileText className="w-5 h-5 mr-2" />}
            Submit for Agent Review
          </button>

          {uploadSuccess && (
            <div className="bg-green-50 border border-green-100 p-4 flex items-center space-x-3 text-green-700 font-bold animate-in slide-in-from-top-2">
              <CheckCircle className="w-5 h-5" />
              <span>Document uploaded successfully. Agent notified.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentLibrary;
