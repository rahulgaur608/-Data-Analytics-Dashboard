import React from 'react';
import { motion } from 'framer-motion';
import './KPICard.css';

const KPICard = ({ title, value, icon: Icon, trend, color }) => {
    return (
        <motion.div
            className="card-panel kpi-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ y: -4, boxShadow: "var(--shadow-lg)" }}
        >
            <div className="kpi-header">
                <div className="kpi-icon-wrapper" style={{ backgroundColor: `${color}15`, color: color }}>
                    <Icon size={24} />
                </div>
                {trend && (
                    <span className={`kpi-trend ${trend > 0 ? 'positive' : 'negative'}`}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                )}
            </div>
            <div className="kpi-content">
                <h3 className="kpi-title">{title}</h3>
                <p className="kpi-value">{value}</p>
            </div>
        </motion.div>
    );
};

export default KPICard;
