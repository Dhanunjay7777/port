"use client"
import { useEffect, useState } from 'react';

export default function Investors() {
    const [investors, setInvestors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchInvestors();
    }, []);

    const fetchInvestors = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/investors');
            const result = await response.json();
            
            if (result.success) {
                setInvestors(result.data);
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching investors:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div style={{textAlign: 'center', padding: '2rem'}}>Loading investors...</div>;
    }

    if (error) {
        return <div style={{textAlign: 'center', padding: '2rem', color: 'red'}}>Error: {error}</div>;
    }

    return (
        <div style={{backgroundColor: '#f8fafc', minHeight: '100vh', padding: '2rem'}}>
            <h1 style={{fontSize: '2.5rem', fontWeight: '700', marginBottom: '2rem', color: '#0f172a'}}>Investors</h1>
            
            {investors.length === 0 ? (
                <p style={{color: '#64748b'}}>No investors found</p>
            ) : (
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem'}}>
                    {investors.map((investor, index) => (
                        <div 
                            key={index} 
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                padding: '1.25rem',
                                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(15, 23, 42, 0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{marginBottom: '1rem', borderBottom: '2px solid #0ea5e9', paddingBottom: '0.75rem'}}>
                                <h2 style={{fontSize: '1.125rem', fontWeight: '600', color: '#0c4a6e', marginBottom: '0.25rem'}}>
                                    {investor.first_name} {investor.last_name}
                                </h2>
                                <p style={{color: '#94a3b8', fontSize: '0.875rem'}}>ID: {investor.investor_id}</p>
                            </div>
                            
                            <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                                <div>
                                    <p style={{color: '#64748b', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Email</p>
                                    <p style={{color: '#1e293b', fontSize: '0.9rem', wordBreak: 'break-all'}}>{investor.email}</p>
                                </div>
                                
                                <div>
                                    <p style={{color: '#64748b', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Phone</p>
                                    <p style={{color: '#1e293b', fontSize: '0.9rem'}}>{investor.phone_number}</p>
                                </div>
                                
                                <div>
                                    <p style={{color: '#64748b', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px'}}>PAN</p>
                                    <p style={{color: '#1e293b', fontSize: '0.9rem', fontFamily: 'monospace'}}>{investor.pan_number}</p>
                                </div>
                                
                                {investor.idx && (
                                    <div>
                                        <p style={{color: '#64748b', fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Index</p>
                                        <p style={{color: '#1e293b', fontSize: '0.9rem'}}>{investor.idx}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            <p style={{fontSize: '0.875rem', color: '#94a3b8', marginTop: '2rem'}}>Total Records: {investors.length}</p>
        </div>
    );
}
