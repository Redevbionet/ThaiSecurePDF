import React from 'react';
import { MaskingOptions } from '../types';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface ConfigPanelProps {
  maskingOptions: MaskingOptions;
  setMaskingOptions: React.Dispatch<React.SetStateAction<MaskingOptions>>;
  password: string;
  setPassword: (pwd: string) => void;
  disabled: boolean;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ 
  maskingOptions, 
  setMaskingOptions, 
  password, 
  setPassword,
  disabled 
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const toggleOption = (key: keyof MaskingOptions) => {
    setMaskingOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      {/* Encryption Settings */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-slate-800">การตั้งค่าความปลอดภัย</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              รหัสผ่านสำหรับเข้ารหัส (AES-256)
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={disabled}
                placeholder="ตั้งรหัสผ่านที่รัดกุม..."
                className="w-full pl-4 pr-10 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all disabled:bg-slate-100 disabled:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                disabled={disabled}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              * ข้อมูลจะถูกเข้ารหัสด้วยมาตรฐาน AES-256
            </p>
          </div>
        </div>
      </div>

      {/* Masking Settings */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <EyeOff className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-slate-800">การปกปิดข้อมูล (Masking)</h3>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={maskingOptions.maskEmails}
              onChange={() => toggleOption('maskEmails')}
              disabled={disabled}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-slate-700">ปกปิดอีเมล (Email)</span>
          </label>

          <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={maskingOptions.maskPhones}
              onChange={() => toggleOption('maskPhones')}
              disabled={disabled}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-slate-700">ปกปิดเบอร์โทรศัพท์</span>
          </label>

          <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={maskingOptions.maskThaiID}
              onChange={() => toggleOption('maskThaiID')}
              disabled={disabled}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-slate-700">ปกปิดเลขบัตรประชาชน</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;