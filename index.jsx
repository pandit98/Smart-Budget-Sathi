import React, { useState, useEffect } from 'react';
import AIChatBot from './src/components/AIChatBot';

const SmartBudgetSathi = () => {
  const [financialData, setFinancialData] = useState({
    income: 62000,
    expenses: 28000,
    savings: 34000,
    savingsRate: 54.8,
  });

  useEffect(() => {
    // Load or calculate financial data
    const loadFinancialData = () => {
      // This would typically load from localStorage or API
      try {
        const stored = localStorage.getItem('sbs_financial_data');
        if (stored) {
          setFinancialData(JSON.parse(stored));
        }
      } catch (e) {
        console.log('No saved data yet');
      }
    };

    loadFinancialData();
  }, []);

  return (
    <div className="sbs-app">
      <header style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
        <h1>💰 Smart Budget Sathi</h1>
        <p style={{ color: '#666', margin: '8px 0 0' }}>Your AI-powered personal budget management assistant</p>
      </header>

      <main style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Dashboard Overview */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
          }}>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Monthly Income</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>₹{financialData.income.toLocaleString()}</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(245, 87, 108, 0.3)'
          }}>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Monthly Expenses</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>₹{financialData.expenses.toLocaleString()}</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            color: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(79, 172, 254, 0.3)'
          }}>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Net Savings</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>₹{financialData.savings.toLocaleString()}</div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            color: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(67, 233, 123, 0.3)'
          }}>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Savings Rate</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>{financialData.savingsRate.toFixed(1)}%</div>
          </div>
        </section>

        {/* Features Section */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ marginBottom: '24px' }}>✨ Key Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {[
              { icon: '📊', title: 'Smart Analytics', desc: 'Visual insights into your spending patterns' },
              { icon: '🤖', title: 'AI Assistant', desc: 'Chat with AI for financial advice' },
              { icon: '💡', title: 'Recommendations', desc: 'Personalized savings strategies' },
              { icon: '🎯', title: 'Goal Tracking', desc: 'Monitor progress toward your goals' },
              { icon: '📈', title: 'Forecasting', desc: 'Predict future financial scenarios' },
              { icon: '🔔', title: 'Smart Alerts', desc: 'Get notified about budget overages' }
            ].map((feature, idx) => (
              <div key={idx} style={{
                background: '#f8f9fa',
                padding: '20px',
                borderRadius: '12px',
                textAlign: 'center',
                border: '1px solid #e0e0e0'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{feature.icon}</div>
                <h3 style={{ marginBottom: '8px', fontSize: '16px' }}>{feature.title}</h3>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Getting Started */}
        <section style={{ background: '#f8f9fa', padding: '32px', borderRadius: '12px', textAlign: 'center' }}>
          <h2 style={{ marginTop: 0 }}>🚀 Getting Started</h2>
          <p style={{ color: '#666', fontSize: '16px' }}>
            Click the AI Assistant button in the bottom-right corner to start a conversation. 
            Ask questions about your finances, get spending analysis, and receive personalized recommendations!
          </p>
        </section>
      </main>

      {/* AI Chatbot Component */}
      <AIChatBot financialData={financialData} />
    </div>
  );
};

export default SmartBudgetSathi;
