export function compressAndUploadImage(file, onComplete) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const maxDim = 1200;
      let width = img.width;
      let height = img.height;
      
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      
      const webpDataUrl = canvas.toDataURL('image/webp', 0.8);
      const originalKB = Math.round(file.size / 1024);
      const webpSize = Math.round((webpDataUrl.length * 3) / 4 / 1024);
      const savingsPercent = Math.round(((file.size - (webpDataUrl.length * 3) / 4) / file.size) * 100);
      
      onComplete({
        value: webpDataUrl,
        originalSize: originalKB + ' KB',
        compressedSize: webpSize + ' KB',
        savings: Math.max(0, savingsPercent) + '%',
        format: 'WebP (Konverze 2.0)'
      });
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}
