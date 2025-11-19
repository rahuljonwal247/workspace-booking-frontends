import { AlertCircle } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
}

export function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="bg-red-900 border border-red-700 rounded-lg p-4 flex gap-3 text-red-200">
      <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
      <p>{message}</p>
    </div>
  );
}