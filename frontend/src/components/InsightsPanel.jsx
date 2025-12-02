import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import './InsightsPanel.css';

const InsightsPanel = ({ insights }) => {
    return (
        <motion.div
            className="card-panel insights-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <div className="insights-header">
                <div className="insights-title-wrapper">
                    <Sparkles size={20} className="insights-icon" />
                    <h3>AI Insights</h3>
                </div>
                <span className="live-badge">
                    <span className="pulse-dot"></span>
                    Live
                </span>
            </div>
            <div className="insights-list">
                {insights.map((insight, index) => (
                    <motion.div
                        key={index}
                        className="insight-item"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                    >
                        <p>{insight}</p>
                        <ArrowRight size={16} className="insight-arrow" />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default InsightsPanel;
