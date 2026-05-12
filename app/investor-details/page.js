"use client"
import { useContext } from "react"
import ProfileContext from "../core/contextjs/ProfileContext"

export default function InvestorDetailPage()
{
    const context = useContext(ProfileContext);
    const {email, password} = context || {};
    
    return (
        <div style={{padding: '2rem', backgroundColor: '#f8fafc', minHeight: '100vh'}}>
            <h1 style={{fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', color: '#0f172a'}}>Investor Details</h1>
            
            <div style={{backgroundColor: '#ffffff', borderRadius: '8px', padding: '2rem', border: '1px solid #e2e8f0', maxWidth: '500px'}}>
                <div style={{marginBottom: '1.5rem'}}>
                    <p style={{color: '#64748b', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase'}}>Email</p>
                    <p style={{color: '#1e293b', fontSize: '1rem'}}>{email || 'Not set'}</p>
                </div>
                
                <div>
                    <p style={{color: '#64748b', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase'}}>Password</p>
                    <p style={{color: '#1e293b', fontSize: '1rem'}}>{password || 'Not set'}</p>
                </div>
            </div>
        </div>
    );
}