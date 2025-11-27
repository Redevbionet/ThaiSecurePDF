import React, { useState } from 'react';
import { Shield, Lock, Download, RefreshCw, AlertTriangle } from 'lucide-react';
import FileUpload from './components/FileUpload';
import ConfigPanel from './components/ConfigPanel';
import ProcessingStatus from './components/ProcessingStatus';
import { FileData, ProcessingStep, MaskingOptions, ProcessedResult } from './types';
import { extractTextFromPDF } from './services/pdfService';
import { maskSensitiveData } from './services/maskingService';
import { encryptData } from './services/encryptionService';

const App: React.FC = () => {
  const [file, setFile] = useState<FileData | null>(null);
  const [password, setPassword] = useState('');
  const [maskingOptions, setMaskingOptions] = useState<MaskingOptions>({
    maskEmails: true,
    maskPhones: true,
    maskThaiID: true,
  });
  const [processingStep, setProcessingStep] = useState<ProcessingStep>(ProcessingStep.IDLE);
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    if (!file || !password) {
      setError("กรุณาเลือกไฟล์และตั้งรหัสผ่าน");
      return;
    }

    try {
      setError(null);
      setResult(null);
      setProcessingStep(ProcessingStep.EXTRACTING);

      // 1. Extract
      const text = await extractTextFromPDF(file.file);
      
      // Artificial delay for UX
      await new Promise(r => setTimeout(r, 800));
      setProcessingStep(ProcessingStep.MASKING);

      // 2. Mask
      const masked = maskSensitiveData(text, maskingOptions);
      
      await new Promise(r => setTimeout(r, 800));
      setProcessingStep(ProcessingStep.ENCRYPTING);

      // 3. Encrypt
      const encrypted = encryptData(masked, password);

      await new Promise(r => setTimeout(r, 800));
      setProcessingStep(ProcessingStep.COMPLETED);

      setResult({
        originalText: text, // Kept in memory only, destroyed on reload
        maskedText: masked,
        encryptedData: encrypted,
        fileName: file.name
      });

    } catch (err: any) {
      setError(err.message || "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
      setProcessingStep(ProcessingStep.ERROR);
    }
  };

  const downloadEncryptedFile = () => {
    if (!result) return;
    
    const blob = new Blob([result.encryptedData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.fileName.replace('.pdf', '')}_encrypted.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Simulate auto-delete source
    alert("ดาวน์โหลดสำเร็จ! ไฟล์ต้นฉบับจะถูกลบออกจากหน่วยความจำเพื่อความปลอดภัย");
    handleReset();
  };

  const handleReset = () => {
    setFile(null);
    setPassword('');
    setProcessingStep(ProcessingStep.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">ThaiSecurePDF</h1>
              <p className="text-xs text-slate-500 font-medium">เข้ารหัสเอกสารมาตรฐาน AES-256</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
            <Lock className="w-3 h-3" />
            ปลอดภัย: ประมวลผลบนเบราว์เซอร์
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">ปกป้องเอกสารสำคัญของคุณ</h2>
          <p className="text-slate-600 max-w-lg mx-auto">
            เครื่องมือเข้ารหัส PDF พร้อมระบบปกปิดข้อมูลส่วนบุคคล (PDPA) อัตโนมัติ 
            ใช้งานง่าย ปลอดภัย ไม่มีการอัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์
          </p>
        </div>

        {/* Step 1: Upload */}
        <FileUpload onFileSelect={setFile} selectedFile={file} />

        {/* Step 2: Configure */}
        {file && processingStep === ProcessingStep.IDLE && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ConfigPanel 
              maskingOptions={maskingOptions}
              setMaskingOptions={setMaskingOptions}
              password={password}
              setPassword={setPassword}
              disabled={false}
            />
            
            <button
              onClick={handleProcess}
              disabled={!password}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 text-lg"
            >
              <Lock className="w-5 h-5" />
              เริ่มกระบวนการเข้ารหัส
            </button>
          </div>
        )}

        {/* Status */}
        <ProcessingStatus step={processingStep} />

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-700 flex items-center gap-3 mb-6">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Result */}
        {processingStep === ProcessingStep.COMPLETED && result && (
          <div className="animate-in zoom-in duration-300">
            <div className="bg-white border border-green-200 rounded-xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">เข้ารหัสเรียบร้อยแล้ว!</h3>
              <p className="text-slate-600 mb-8">
                ไฟล์ของคุณได้รับการปกปิดข้อมูลและเข้ารหัสอย่างปลอดภัย
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <span className="block text-xs text-slate-400 uppercase font-bold mb-1">ความยาวต้นฉบับ</span>
                  <span className="text-xl font-mono font-semibold text-slate-700">{result.originalText.length.toLocaleString()}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <span className="block text-xs text-slate-400 uppercase font-bold mb-1">สถานะข้อมูล</span>
                  <span className="text-xl font-semibold text-green-600">Masked</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={downloadEncryptedFile}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  ดาวน์โหลดไฟล์ (.txt)
                </button>
                <button
                  onClick={handleReset}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-bold py-3 px-8 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  ทำรายการใหม่
                </button>
              </div>
            </div>
            
            <p className="text-center text-xs text-slate-400 mt-6 max-w-md mx-auto">
              หมายเหตุ: เพื่อความปลอดภัยสูงสุด ไฟล์ต้นฉบับจะถูกลบออกจากหน่วยความจำของเบราว์เซอร์ทันทีที่คุณกดดาวน์โหลดหรือรีเซ็ต
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;