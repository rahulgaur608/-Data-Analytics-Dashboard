import React, { useState, useRef } from 'react';
import { X, UploadCloud, File, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './UploadModal.css';

const UploadModal = ({ isOpen, onClose }) => {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (fileList) => {
        const newFiles = Array.from(fileList).map(file => ({
            name: file.name,
            size: (file.size / 1024).toFixed(2) + ' KB',
            status: 'pending'
        }));
        setFiles([...files, ...newFiles]);
    };

    const onButtonClick = () => {
        inputRef.current.click();
    };

    const handleUpload = () => {
        setUploading(true);
        // Mock upload process
        setTimeout(() => {
            setFiles(files.map(f => ({ ...f, status: 'complete' })));
            setUploading(false);
            setTimeout(onClose, 1500); // Close after success
        }, 2000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="modal-content"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={e => e.stopPropagation()}
                >
                    <div className="modal-header">
                        <h3>Upload Data</h3>
                        <button className="close-btn" onClick={onClose}>
                            <X size={20} />
                        </button>
                    </div>

                    <div
                        className={`drop-zone ${dragActive ? 'active' : ''}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={onButtonClick}
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            multiple
                            className="file-input"
                            onChange={handleChange}
                        />
                        <div className="drop-content">
                            <div className="icon-circle">
                                <UploadCloud size={32} />
                            </div>
                            <p className="drop-text">
                                <span className="highlight">Click to upload</span> or drag and drop
                            </p>
                            <p className="drop-hint">CSV, Excel, or JSON (max 10MB)</p>
                        </div>
                    </div>

                    {files.length > 0 && (
                        <div className="file-list">
                            {files.map((file, idx) => (
                                <div key={idx} className="file-item">
                                    <div className="file-info">
                                        <File size={16} className="file-icon" />
                                        <div className="file-details">
                                            <span className="file-name">{file.name}</span>
                                            <span className="file-size">{file.size}</span>
                                        </div>
                                    </div>
                                    {file.status === 'complete' ? (
                                        <CheckCircle size={18} className="success-icon" />
                                    ) : (
                                        <div className="status-pending">Ready</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="modal-footer">
                        <button className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button
                            className="btn-primary"
                            disabled={files.length === 0 || uploading}
                            onClick={handleUpload}
                        >
                            {uploading ? 'Uploading...' : 'Upload Files'}
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default UploadModal;
