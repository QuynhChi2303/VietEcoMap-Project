import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import TrangChu from './pages/TrangChu';
import KhamPha from './pages/KhamPha';
import QuetQR from './pages/QuetQR';
import BanDoXanh from './pages/BanDoXanh';
import HoChieu from './pages/HoChieu';
import UuDai from './pages/UuDai';
import CaNhan from './pages/TrangCaNhan';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<TrangChu />} />
          <Route path="/kham-pha" element={<KhamPha />} />
          <Route path="/quet-qr" element={<QuetQR />} />
          <Route path="/ban-do" element={<BanDoXanh />} />
          <Route path="/ho-chieu" element={<HoChieu />} />
          <Route path="/uu-dai" element={<UuDai />} />
          <Route path="/ca-nhan" element={<CaNhan />} />

          {/* Đường dẫn không tồn tại sẽ tự quay về Trang chủ */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;