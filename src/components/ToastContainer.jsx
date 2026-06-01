import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function ToastContainer({ message, type }) {
  return (
    <div className="toast-container">
      <div className={`toast ${type} show`}>
        <div className="toast-icon">
          {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
        </div>
        <div className="toast-message">{message}</div>
      </div>
    </div>
  );
}
