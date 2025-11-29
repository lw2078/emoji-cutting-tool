import JSZip from 'jszip';
import saveAs from 'file-saver';
import { SlicedImage } from '../types';

export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
};

export const sliceImage = async (
  imageSrc: string,
  rows: number,
  cols: number
): Promise<SlicedImage[]> => {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas context not supported');
  }

  const chunkWidth = img.width / cols;
  const chunkHeight = img.height / rows;

  const slices: SlicedImage[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Set canvas to chunk size
      canvas.width = chunkWidth;
      canvas.height = chunkHeight;
      
      // Clear canvas
      ctx.clearRect(0, 0, chunkWidth, chunkHeight);

      // Draw the specific section of the source image
      ctx.drawImage(
        img,
        c * chunkWidth, // source x
        r * chunkHeight, // source y
        chunkWidth,     // source width
        chunkHeight,    // source height
        0,              // dest x
        0,              // dest y
        chunkWidth,     // dest width
        chunkHeight     // dest height
      );

      // Convert to blob
      const blob = await new Promise<Blob | null>((resolve) => 
        canvas.toBlob(resolve, 'image/png')
      );

      if (blob) {
        slices.push({
          id: `row-${r}-col-${c}`,
          blob,
          url: URL.createObjectURL(blob),
          name: `slice_${r + 1}_${c + 1}.png`
        });
      }
    }
  }

  return slices;
};

export const downloadZip = async (slices: SlicedImage[]) => {
  const zip = new JSZip();
  
  slices.forEach((slice) => {
    zip.file(slice.name, slice.blob);
  });

  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, 'sliced-images.zip');
};