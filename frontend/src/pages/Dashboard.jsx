import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Users, DollarSign, TrendingUp } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import UploadModal from '../components/UploadModal';
import KPICard from '../components/KPICard';
import SalesChart from '../components/SalesChart';
import InsightsPanel from '../components/InsightsPanel';
import SatisfactionRadar from '../components/SatisfactionRadar';
import CategoryBarChart from '../components/CategoryBarChart';
import AnalyticsView from './Analytics';
import ReportsView from './Reports';
import './Dashboard.css';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [kpis, setKpis] = useState(null);
    const [predictions, setPredictions] = useState(null);
    const [insights, setInsights] = useState([]);
    const [satisfaction, setSatisfaction] = useState(null);
    const [revenueCategory, setRevenueCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                let kpiData, predData, insightsData, satisfactionData, revenueCategoryData;

                try {
                    const [kpiRes, predRes, insightsRes, satisfactionRes, revenueCategoryRes] = await Promise.all([
                        axios.get('http://localhost:8000/api/kpis'),
                        axios.get('http://localhost:8000/api/predictions'),
                        axios.get('http://localhost:8000/api/insights'),
                        axios.get('http://localhost:8000/api/satisfaction'),
                        axios.get('http://localhost:8000/api/revenue-category')
                    ]);
                    kpiData = kpiRes.data;
                    predData = predRes.data;
                    insightsData = insightsRes.data.insights;
                    satisfactionData = satisfactionRes.data;
                    revenueCategoryData = revenueCategoryRes.data;
                } catch (err) {
                    console.warn("Backend not reachable, using mock data", err);
                    kpiData = {
                        total_revenue: 1250000,
                        active_users: 4500,
                        customer_satisfaction: 4.8,
                        churn_rate: 2.1
                    };
                    predData = {
                        historical: [
                            { month: "Jan", value: 100 }, { month: "Feb", value: 120 },
                            { month: "Mar", value: 115 }, { month: "Apr", value: 130 },
                            { month: "May", value: 145 }, { month: "Jun", value: 160 }
                        ],
                        forecast: [
                            { month: "Jul", value: 165 }, { month: "Aug", value: 175 },
                            { month: "Sep", value: 180 }
                        ]
                    };
                    insightsData = [
                        "Revenue is projected to grow by 12% next quarter based on current trends.",
                        "Customer churn risk is highest among users with < 3 logins per month.",
                        "Product X is gaining traction in the European market."
                    ];
                    satisfactionData = [
                        { subject: "Support", A: 120, fullMark: 150 },
                        { subject: "Speed", A: 98, fullMark: 150 },
                        { subject: "Reliability", A: 86, fullMark: 150 },
                        { subject: "Price", A: 99, fullMark: 150 },
                        { subject: "Features", A: 85, fullMark: 150 },
                        { subject: "UX", A: 65, fullMark: 150 }
                    ];
                    revenueCategoryData = [
                        { name: "Enterprise", value: 4000 },
                        { name: "SMB", value: 3000 },
                        { name: "Consumer", value: 2000 },
                        { name: "Gov", value: 2780 },
                        { name: "Edu", value: 1890 },
                    ];
                }

                setKpis(kpiData);
                setPredictions(predData);
                setInsights(insightsData);
                setSatisfaction(satisfactionData);
                setRevenueCategory(revenueCategoryData);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDownload = () => {
        // Generate CSV content
        const headers = ['Metric', 'Value', 'Trend'];
        const rows = [
            ['Total Revenue', kpis?.total_revenue, '12.5%'],
            ['Active Users', kpis?.active_users, '8.2%'],
            ['Customer Satisfaction', kpis?.customer_satisfaction, '2.1%'],
            ['Churn Rate', kpis?.churn_rate, '-0.5%']
        ];

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        // Create blob and download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'nexus_analytics_report.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const [searchQuery, setSearchQuery] = useState('');

    // Filter insights based on search query
    const filteredInsights = insights.filter(insight =>
        insight.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'analytics':
                return <AnalyticsView />;
            case 'reports':
                return <ReportsView />;
            default:
                return (
                    <div className="dashboard-container">
                        <div className="kpi-grid">
                            <KPICard
                                title="Total Revenue"
                                value={`$${(kpis?.total_revenue / 1000000).toFixed(2)}M`}
                                icon={DollarSign}
                                trend={12.5}
                                color="#3b82f6"
                            />
                            <KPICard
                                title="Active Users"
                                value={kpis?.active_users.toLocaleString()}
                                icon={Users}
                                trend={8.2}
                                color="#8b5cf6"
                            />
                            <KPICard
                                title="Satisfaction"
                                value={kpis?.customer_satisfaction}
                                icon={Activity}
                                trend={2.1}
                                color="#10b981"
                            />
                            <KPICard
                                title="Churn Rate"
                                value={`${kpis?.churn_rate}%`}
                                icon={TrendingUp}
                                trend={-0.5}
                                color="#f59e0b"
                            />
                        </div>

                        <div className="charts-grid">
                            <div className="main-chart-section">
                                <SalesChart data={predictions?.historical || []} forecast={predictions?.forecast || []} />
                            </div>
                            <div className="insights-section">
                                <InsightsPanel insights={filteredInsights} />
                            </div>
                        </div>
                        <div className="secondary-grid">
                            <SatisfactionRadar data={satisfaction} />
                            <CategoryBarChart data={revenueCategory} />
                        </div>
                    </div>
                );
        }
    };

    const getPageTitle = () => {
        switch (activeTab) {
            case 'analytics': return 'Analytics Overview';
            case 'reports': return 'Reports & Documents';
            default: return 'Dashboard Overview';
        }
    };

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="app-layout">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onUploadClick={() => setIsUploadOpen(true)}
            />

            <div className="main-content">
                <TopBar
                    title={getPageTitle()}
                    onDownloadClick={handleDownload}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />

                {renderContent()}
            </div>

            <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
        </div>
    );
};

export default Dashboard;
