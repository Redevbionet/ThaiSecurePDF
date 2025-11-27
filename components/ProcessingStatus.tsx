import React from 'react';
import { ProcessingStep } from '../types';
import { CheckCircle2, Loader2, Lock, FileSearch, Eraser } from 'lucide-react';

interface ProcessingStatusProps {
  step: ProcessingStep;
}

const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ step }) => {
  const steps = [
    { id: ProcessingStep.EXTRACTING, label: 'แปลง PDF เป็นข้อความ', icon: FileSearch },
    { id: ProcessingStep.MASKING, label: 'ปกปิดข้อมูลส่วนตัว', icon: Eraser },
    { id: ProcessingStep.ENCRYPTING, label: 'เข้ารหัส AES-256', icon: Lock },
  ];

  if (step === ProcessingStep.IDLE || step === ProcessingStep.COMPLETED) return null;

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8">
      <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
        กำลังประมวลผล...
      </h3>
      
      <div className="space-y-4">
        {steps.map((s, idx) => {
          const isActive = step === s.id;
          const isPast = getStepOrder(step) > getStepOrder(s.id);
          const Icon = s.icon;

          return (
            <div key={s.id} className={`flex items-center gap-3 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center
                ${isPast ? 'bg-green-100 text-green-600' : isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}
              `}>
                {isPast ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-sm font-medium ${isActive ? 'text-blue-700' : 'text-slate-600'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const getStepOrder = (step: ProcessingStep): number => {
  switch (step) {
    case ProcessingStep.EXTRACTING: return 1;
    case ProcessingStep.MASKING: return 2;
    case ProcessingStep.ENCRYPTING: return 3;
    case ProcessingStep.COMPLETED: return 4;
    default: return 0;
  }
};

export default ProcessingStatus;