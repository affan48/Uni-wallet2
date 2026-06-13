import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scanner } from '@yudiel/react-qr-scanner';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const StudentScanQR = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleScan = (detectedCodes: any[]) => {
    if (detectedCodes && detectedCodes.length > 0) {
      const data = detectedCodes[0].rawValue;
      if (data) {
        // We expect the QR code to contain the URL for the menu
        // Check if it's a valid url or just contains /student/menu
        try {
          const url = new URL(data);
          if (url.pathname.includes('/student/menu') || url.href.includes('/student/menu')) {
            toast.success('Table QR Scanned Successfully!');
            navigate('/student/menu');
          } else {
            setError('Invalid QR code. Please scan a valid table QR.');
            setTimeout(() => setError(null), 3000);
          }
        } catch (e) {
          // If it's not a valid URL, check if it's just a path
          if (data.includes('/student/menu')) {
            toast.success('Table QR Scanned Successfully!');
            navigate('/student/menu');
          } else {
            setError('Invalid QR code format.');
            setTimeout(() => setError(null), 3000);
          }
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-white hover:bg-white/20"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-white font-display font-bold text-lg">Scan Table QR</h1>
        <div className="w-10" /> {/* Placeholder for alignment */}
      </div>

      {/* Scanner Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center">
        <div className="w-full max-w-md aspect-square overflow-hidden rounded-3xl relative">
          <Scanner 
            onScan={handleScan}
            components={{
              audio: false,
              onOff: true,
              torch: true,
              zoom: true,
              finder: true
            }}
          />
          
          {/* Overlay to dim edges and highlight center box */}
          <div className="absolute inset-0 pointer-events-none border-[40px] border-black/40 rounded-3xl"></div>
          
          {/* Scanning animation line */}
          <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-accent shadow-[0_0_8px_2px_rgba(255,214,0,0.5)] animate-pulse" />
        </div>

        {error && (
          <div className="absolute bottom-24 bg-destructive/90 text-white px-4 py-3 rounded-xl flex items-center gap-2 max-w-xs text-center animate-in fade-in slide-in-from-bottom-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
        
        <p className="text-white/70 text-center mt-8 max-w-xs text-sm">
          Point your camera at the QR code on your table to view the menu and place your order.
        </p>
      </div>
    </div>
  );
};

export default StudentScanQR;
