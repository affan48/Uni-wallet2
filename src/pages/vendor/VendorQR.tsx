import { QrCode, Download, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import QRCode from 'react-qr-code';

const VendorQR = () => {
  // Generate the URL for the student menu
  const qrUrl = `${window.location.origin}/student/menu`;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const svg = document.getElementById('vendor-qr-code');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      // Set canvas size to match SVG plus some padding
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      
      if (ctx) {
        // Draw white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Draw image in center
        ctx.drawImage(img, 20, 20);
        
        // Trigger download
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'uniwallet-table-qr.png';
        downloadLink.href = `${pngFile}`;
        downloadLink.click();
      }
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 print:p-0 print:m-0">
      <div className="print:hidden">
        <h1 className="font-display font-extrabold text-2xl text-foreground mb-1">Table QR Code</h1>
        <p className="text-muted-foreground">Print or download this QR code for your tables so students can easily scan and order.</p>
      </div>

      <div className="premium-card rounded-3xl p-8 flex flex-col items-center justify-center text-center print:shadow-none print:border-none print:p-0">
        <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm border border-border inline-block">
          <QRCode
            id="vendor-qr-code"
            value={qrUrl}
            size={256}
            level="H" // High error correction so it scans easily even if slightly damaged
            className="w-48 h-48 sm:w-64 sm:h-64"
          />
        </div>
        
        <h2 className="font-display font-bold text-2xl mb-2 text-foreground">Scan to Order</h2>
        <p className="text-muted-foreground max-w-sm mb-8 print:hidden">
          Students can scan this code with the UniWallet app or their phone's camera to instantly view the menu.
        </p>

        {/* Buttons - Hidden when printing */}
        <div className="flex gap-4 print:hidden">
          <Button variant="outline" size="lg" onClick={handleDownload}>
            <Download className="w-5 h-5 mr-2" />
            Download PNG
          </Button>
          <Button variant="hero" size="lg" onClick={handlePrint}>
            <Printer className="w-5 h-5 mr-2" />
            Print QR
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VendorQR;
