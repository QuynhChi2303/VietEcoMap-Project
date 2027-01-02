import React from 'react';
import { NavLink } from 'react-router-dom';

import scanQR from '../assets/scan_QR.svg';
import placeIcon from '../assets/outline-place.svg';
import passportIcon from '../assets/digital_passport.svg';
import giftIcon from '../assets/gift.svg';

function BottomNav() {
  const navItemStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textDecoration: 'none',
    color: '#757575',
    fontSize: '12px',
    gap: '4px'
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '10px 0',
      backgroundColor: '#ffffff',
      borderTop: '1px solid #eee',
      position: 'fixed',
      bottom: 0,
      width: '100%', 
      maxWidth: '430px' 
    }}>
      
      {/* 1. Nút Khám phá */}
      <NavLink to="/kham-pha" style={navItemStyle}>
        <img src={placeIcon} alt="Khám phá" style={{ height: '24px' }} />
        <span>Khám phá</span>
      </NavLink>

      {/* 2. Nút Bản đồ */}
      <NavLink to="/ban-do" style={navItemStyle}>
        <div style={{ fontSize: '24px' }}>🗺️</div>
        <span>Bản đồ</span>
      </NavLink>

      {/* 3. Nút SCAN QR (Nổi bật ở giữa) */}
      <NavLink to="/quet-qr" style={{ ...navItemStyle, color: '#2E7D32', fontWeight: 'bold' }}>
        <div style={{
          backgroundColor: '#E8F5E9',
          padding: '10px',
          borderRadius: '50%',
          marginBottom: '-15px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <img src={scanQR} alt="Quét QR" style={{ height: '32px' }} />
        </div>
        <span>Quét QR</span>
      </NavLink>

      {/* 4. Nút Hộ chiếu */}
      <NavLink to="/ho-chieu" style={navItemStyle}>
        <img src={passportIcon} alt="Hộ chiếu" style={{ height: '24px' }} />
        <span>Hộ chiếu</span>
      </NavLink>

      {/* 5. Nút Ưu đãi */}
      <NavLink to="/uu-dai" style={navItemStyle}>
        <img src={giftIcon} alt="Ưu đãi" style={{ height: '24px' }} />
        <span>Ưu đãi</span>
      </NavLink>

    </div>
  );
}

export default BottomNav;