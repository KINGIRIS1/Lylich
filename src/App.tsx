import React, { useState, useEffect } from 'react';
import { Loader2, Printer, FileText, Upload, CheckCircle2, ExternalLink, Settings } from 'lucide-react';
import { extractCVData, checkApiKey } from './services/geminiService';
import { EmployeeData, emptyEmployeeData } from './types';
import { FormHS02 } from './components/FormHS02';
import { FormHS01 } from './components/FormHS01';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [data, setData] = useState<EmployeeData | null>(null);
  const [activeTab, setActiveTab] = useState<'hs01' | 'hs02'>('hs02');
  const [error, setError] = useState('');
  const [showPrintWarning, setShowPrintWarning] = useState(false);
  
  // Settings State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [keyStatus, setKeyStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');

  useEffect(() => {
    const storedKey = localStorage.getItem('gemini_api_key');
    if (storedKey) setApiKeyInput(storedKey);
  }, []);

  const handleExtract = async () => {
    if (!inputText.trim()) {
      setError('Vui lòng nhập văn bản Sơ yếu lý lịch trước khi trích xuất.');
      return;
    }
    
    setIsProcessing(true);
    setError('');
    
    try {
      const extracted = await extractCVData(inputText);
      setData({ ...emptyEmployeeData, ...extracted } as EmployeeData);
      setActiveTab('hs02');
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra khi xử lý dữ liệu.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePrint = () => {
    // Check if the app is running inside the AI Studio iframe
    if (window.self !== window.top) {
      setShowPrintWarning(true);
    } else {
      setTimeout(() => window.print(), 100);
    }
  };

  const handleCheckKey = async () => {
    if (!apiKeyInput.trim()) return;
    setKeyStatus('checking');
    const isValid = await checkApiKey(apiKeyInput.trim());
    setKeyStatus(isValid ? 'valid' : 'invalid');
  };

  const handleSaveKey = () => {
    if (apiKeyInput.trim()) {
      localStorage.setItem('gemini_api_key', apiKeyInput.trim());
    } else {
      localStorage.removeItem('gemini_api_key');
    }
    setIsSettingsOpen(false);
    setKeyStatus('idle');
  };

  return (
    <div className="h-screen print:h-auto print:block flex flex-col p-6 print:p-0 max-w-[1400px] print:max-w-none mx-auto w-full bg-[var(--bg-color)] print:bg-white relative">
      
      {/* SETTINGS BUTTON */}
      <button
        onClick={() => setIsSettingsOpen(true)}
        className="fixed top-4 right-4 z-[50] p-3 bg-white rounded-full shadow-md hover:bg-gray-50 border border-gray-200 text-gray-600 transition-colors no-print"
        title="Cài đặt hệ thống"
      >
        <Settings className="w-5 h-5" />
      </button>

      <header className="flex w-full justify-between items-center mb-6 no-print shrink-0">
        <div className="text-xl font-extrabold text-[var(--primary)] flex items-center gap-2">
          <div className="w-8 h-8 bg-[var(--primary)] rounded-lg flex items-center justify-center text-white">
            <FileText className="w-5 h-5" />
          </div>
          CONVERTER HS-VN
        </div>
        <div className="text-[var(--text-muted)] text-[14px]">
          Phiên bản 2.4.0 • Chào buổi sáng
        </div>
      </header>

      <main className="bento-container flex-1 min-h-0 no-print">
        {/* SOURCE UPLOAD */}
        <div className="card source-upload">
          <div className="card-title">
            <span>Tài liệu nguồn (CV)</span>
            {data ? (
                <span className="status-badge bg-[var(--success)]">Đã trích xuất</span>
            ) : (
                <span className="status-badge" style={{ backgroundColor: '#F59E0B' }}>Chờ nhập liệu</span>
            )}
          </div>
          
          <p className="text-[13px] text-[var(--text-muted)] mb-3">
            Dán toàn bộ nội dung Sơ yếu lý lịch dạng văn bản vào khung bên dưới.
          </p>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 w-full p-4 border border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--primary)] font-mono text-sm resize-none mb-4"
            placeholder="Ví dụ: Họ và tên: NGUYỄN VĂN A&#10;Sinh ngày: 01/01/1990..."
          />
          
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 border border-red-200 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleExtract}
            disabled={isProcessing || !inputText.trim()}
            className="btn btn-primary"
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                Đang xử lý bằng AI...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                {data ? 'TRÍCH XUẤT LẠI' : 'BẮT ĐẦU CHUYỂN ĐỔI'}
              </>
            )}
          </button>
          
          {data && !isProcessing && (
             <div className="file-info mt-0">
               <span className="text-lg text-[var(--success)]"><CheckCircle2 className="fill-current w-6 h-6" /></span>
               <div>
                 <strong className="text-[var(--text-main)]">Đã trích xuất thành công</strong><br/>
                 <span className="text-[11px] opacity-70 text-[var(--text-main)]">Dữ liệu sẵn sàng để đồng bộ vào biểu mẫu.</span>
               </div>
             </div>
          )}
        </div>

        {/* CONDITIONALLY RENDER PREVIEW OR BENTO PLACEHOLDERS */}
        {data ? (
           <div className="card preview-panel flex flex-col overflow-hidden">
              <div className="card-title shrink-0">
                 <span>Xem trước biểu mẫu ({activeTab.toUpperCase()})</span>
                 <button onClick={handlePrint} className="flex items-center gap-2 text-[var(--primary)] hover:bg-[var(--primary-soft)] px-3 py-1.5 rounded-lg transition-colors font-semibold">
                    <Printer className="w-4 h-4" /> In / Lưu PDF
                 </button>
              </div>

              <div className="flex gap-4 mb-4 shrink-0">
                <div className={`form-item m-0 flex-1 ${activeTab === 'hs01' ? 'active' : ''}`} onClick={() => setActiveTab('hs01')}>
                  <div className="mr-3 text-xl">📑</div>
                  <div>
                    <div className="font-semibold text-[14px]">Mẫu HS01-VC/BNV</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Sơ yếu lý lịch cán bộ</div>
                  </div>
                </div>
                <div className={`form-item m-0 flex-1 ${activeTab === 'hs02' ? 'active' : ''}`} onClick={() => setActiveTab('hs02')}>
                  <div className="mr-3 text-xl">📑</div>
                  <div>
                    <div className="font-semibold text-[14px]">Mẫu HS02-VC/BNV</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Sơ yếu lý lịch tóm tắt</div>
                  </div>
                </div>
              </div>

              <div className="preview-doc overflow-auto flex-1 p-6 bg-slate-200 min-h-[400px]">
                  <div className="w-max mx-auto shadow-xl bg-white transition-opacity">
                     {activeTab === 'hs01' ? <FormHS01 data={data} /> : <FormHS02 data={data} />}
                  </div>
              </div>
           </div>
        ) : (
           <>
            {/* TARGET SELECTION */}
            <div className="card target-selection">
              <div className="card-title">Mẫu tài liệu đích</div>
              <div className="flex gap-4 h-full">
                <div className="form-item active flex-1 m-0">
                  <div className="mr-3 text-xl">📑</div>
                  <div>
                    <div className="font-semibold text-[14px]">Mẫu HS01-VC/BNV</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Sơ yếu lý lịch cán bộ</div>
                  </div>
                </div>
                <div className="form-item active flex-1 m-0">
                  <div className="mr-3 text-xl">📑</div>
                  <div>
                    <div className="font-semibold text-[14px]">Mẫu HS02-VC/BNV</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Sơ yếu lý lịch tóm tắt</div>
                  </div>
                </div>
              </div>
            </div>

            {/* DATA MAPPING PREVIEW - MOCK */}
            <div className="card data-mapping opacity-60 pointer-events-none">
              <div className="card-title">Dữ liệu trích xuất</div>
              <div className="mapping-list flex-1">
                <div className="mapping-row"><span className="field-label">Họ và tên:</span><span className="field-value">---</span></div>
                <div className="mapping-row"><span className="field-label">Ngày sinh:</span><span className="field-value">---</span></div>
                <div className="mapping-row"><span className="field-label">Quê quán:</span><span className="field-value">---</span></div>
                <div className="mapping-row"><span className="field-label">Trình độ:</span><span className="field-value">---</span></div>
                <div className="mapping-row"><span className="field-label">Bậc lương:</span><span className="field-value">---</span></div>
                <div className="mapping-row"><span className="field-label">Sức khỏe:</span><span className="field-value">---</span></div>
              </div>
              <div className="mt-4 text-[12px] text-[var(--text-muted)] pt-3 border-t border-[var(--border-color)]">
                Thông tin được trích xuất tự động từ CV nhờ sức mạnh của AI.
              </div>
            </div>

            {/* EXPORT PANEL */}
            <div className="card export-panel opacity-60 pointer-events-none">
              <div className="card-title">Xuất tài liệu</div>
              <div className="preview-doc mb-4">
                <div className="bg-white w-[40px] h-[50px] mb-3 rounded border border-[var(--border-color)] flex flex-col p-1 gap-[3px]">
                    <div className="skeleton-line w-full h-[2px]"></div>
                    <div className="skeleton-line w-[80%] h-[2px]"></div>
                    <div className="skeleton-line w-[90%] h-[2px]"></div>
                </div>
                <div className="skeleton-line w-[60%]"></div>
                <div className="skeleton-line w-[90%]"></div>
                <div className="skeleton-line w-[40%]"></div>
                <div className="absolute bottom-5 right-5 text-[var(--primary)] text-[11px] font-bold">PREVIEW</div>
              </div>
              <div className="flex flex-col">
                <button className="btn btn-primary" disabled>
                  TIẾN HÀNH In
                </button>
              </div>
            </div>
           </>
        )}
      </main>

      {/* PRINT FALLBACK - Visible only when printing */}
      <div className="print-only">
          {data && (activeTab === 'hs01' ? <FormHS01 data={data} /> : <FormHS02 data={data} />)}
      </div>

      {/* WARNING MODAL FOR IFRAME PRINTING */}
      {showPrintWarning && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
               <ExternalLink className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-[var(--text-main)]">Trình duyệt từ chối In</h3>
            <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)] mb-8">
              Môi trường xem trước hiện tại của AI Studio đang ở trong khung bảo mật (iFrame), nên tính năng Gọi Lưu PDF / In của trình duyệt bị ẩn đi.
              <br/><br/>
              Bạn hãy nhấp vào biểu tượng mũi tên <strong>"Open app in new tab"</strong> <em>(ở góc trên bên phải màn hình này)</em>. Tại tab mới, tính năng In và trích xuất PDF sẽ hoạt động 100%.
            </p>
            <button onClick={() => setShowPrintWarning(false)} className="btn btn-primary w-full shadow-md">
              Đã hiểu, tôi sẽ mở ở tab mới
            </button>
          </div>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                  <Settings className="w-5 h-5 text-[var(--primary)]"/> Cài đặt hệ thống
               </h3>
               <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg w-8 h-8 flex items-center justify-center transition-colors">✕</button>
            </div>

            <label className="text-sm font-semibold mb-2 text-[var(--text-main)]">Google Gemini API Key</label>
            <p className="text-xs text-[var(--text-muted)] mb-4">
               Nếu bạn muốn sử dụng ứng dụng này độc lập (Vercel, Local), hãy nhập Gemini API Key của bạn vào dưới đây.
            </p>
            
            <input
               type="password"
               className="w-full p-3 border border-gray-300 rounded-lg mb-4 outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary-soft)] transition-all font-mono text-sm"
               placeholder="Nhập API Key bắt đầu bằng AIza..."
               value={apiKeyInput}
               onChange={(e) => {
                   setApiKeyInput(e.target.value);
                   setKeyStatus('idle');
               }}
            />

            <div className="min-h-[24px] mb-4">
               {keyStatus === 'checking' && <p className="text-[13px] text-blue-600 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Đang kiểm tra Key...</p>}
               {keyStatus === 'valid' && <p className="text-[13px] text-[var(--success)] flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> API Key hợp lệ và hoạt động tốt!</p>}
               {keyStatus === 'invalid' && <p className="text-[13px] text-red-600">❌ API Key không hợp lệ hoặc không có quyền truy cập.</p>}
            </div>

            <div className="flex gap-3">
               <button onClick={handleCheckKey} disabled={keyStatus === 'checking' || !apiKeyInput.trim()} className="flex-1 py-3 px-4 rounded-xl bg-gray-100 font-semibold text-gray-700 hover:bg-gray-200 disabled:opacity-50 transition-colors text-[14px]">
                  Kiểm tra Key
               </button>
               <button onClick={handleSaveKey} className="flex-1 py-3 px-4 rounded-xl bg-[var(--primary)] font-semibold text-white hover:bg-blue-700 transition-colors shadow-md text-[14px]">
                  Lưu & Đóng
               </button>
            </div>
            <p className="text-xs text-gray-400 mt-6 text-center bg-gray-50 p-3 rounded-lg">
               Khóa API của bạn được lưu an toàn cục bộ trong trình duyệt (localStorage), không gửi đi đâu ngoài Google.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
