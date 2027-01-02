import React from 'react';
import logo from '../assets/logo.svg';

function Header() {
  return (
    <div style={{
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '10px 15px', 
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #eee'
    }}>
      
      {/* Nút Hamburger (3 gạch) */}
      <div style={{ fontSize: '24px', cursor: 'pointer' }}>
        ☰
      </div>

      {/* Logo dự án */}
      <div>
        <img src={logo} alt="VietEcoMap Logo" style={{ height: '30px' }} />
      </div>

      {/* Cụm Điểm xanh & Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ 
          backgroundColor: '#E8F5E9', 
          color: '#2E7D32', 
          padding: '4px 10px', 
          borderRadius: '20px', 
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          120 🍃
        </div>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          borderRadius: '50%', 
          backgroundColor: '#4CAF50', 
          color: 'white', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          fontWeight: 'bold'
        }}>
          MN
        </div>
      </div>

    </div>
  );
}

export default Header;