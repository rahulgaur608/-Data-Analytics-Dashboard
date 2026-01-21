import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'framer-motion';

const AnalyticsView = () => {
    const data = [
        { name: 'Mon', visits: 4000, bounce: 2400 },
        { name: 'Tue', visits: 3000, bounce: 1398 },
        { name: 'Wed', visits: 2000, bounce: 9800 },
        { name: 'Thu', visits: 2780, bounce: 3908 },
        { name: 'Fri', visits: 1890, bounce: 4800 },
        { name: 'Sat', visits: 2390, bounce: 3800 },
        { name: 'Sun', visits: 3490, bounce: 4300 },
    ];

    return (
        <motion.div
            className="analytics-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="card-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                <h3>Traffic Overview</h3>
                <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
                    <ResponsiveContainer>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <Line type="monotone" dataKey="visits" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                            <Line type="monotone" dataKey="bounce" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card-panel" style={{ padding: '1.5rem' }}>
                <h3>User Engagement</h3>
                <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
                    <ResponsiveContainer>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                            <Bar dataKey="visits" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </motion.div>
    );
};

export default AnalyticsView;
