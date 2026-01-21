import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const ReportsView = () => {
    const reports = [
        { id: 1, name: 'Q3 Financial Report', date: 'Oct 15, 2023', size: '2.4 MB', type: 'PDF' },
        { id: 2, name: 'User Growth Analysis', date: 'Oct 12, 2023', size: '1.8 MB', type: 'CSV' },
        { id: 3, name: 'Marketing Performance', date: 'Oct 10, 2023', size: '3.2 MB', type: 'PDF' },
        { id: 4, name: 'Server Health Log', date: 'Oct 08, 2023', size: '4.1 MB', type: 'LOG' },
        { id: 5, name: 'Customer Satisfaction Survey', date: 'Oct 05, 2023', size: '1.2 MB', type: 'CSV' },
    ];

    return (
        <motion.div
            className="reports-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="card-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h3>Generated Reports</h3>
                    <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                        Generate New Report
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {reports.map((report) => (
                        <div
                            key={report.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem',
                                backgroundColor: '#f8fafc',
                                borderRadius: '8px',
                                border: '1px solid #e2e8f0'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '8px',
                                    backgroundColor: '#eff6ff',
                                    color: '#3b82f6',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: '500', color: '#0f172a' }}>{report.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>{report.date} • {report.size}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="icon-btn" title="View">
                                    <Eye size={18} />
                                </button>
                                <button className="icon-btn" title="Download">
                                    <Download size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ReportsView;
