export interface SliceConfig {
  rows: number;
  cols: number;
}

export interface SlicedImage {
  id: string;
  blob: Blob;
  url: string;
  name: string;
}

export interface ImageDimensions {
  width: number;
  height: number;
}