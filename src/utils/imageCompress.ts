import { MAX_CERT_UPLOAD_BYTES, MAX_CLIENT_IMAGE_PICK_BYTES } from './validation';

const COMPRESSIBLE_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export interface ScaledDimensions {
  width: number;
  height: number;
}

export interface OptimizeUploadFileResult {
  file: File;
  compressed: boolean;
  originalBytes: number;
  finalBytes: number;
}

/**
 * Pure helper to compute target width/height within maxDimension while preserving aspect ratio.
 * Never upscales images smaller than maxDimension.
 */
export function computeScaledDimensions(
  width: number,
  height: number,
  maxDimension: number
): ScaledDimensions {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return { width: 1, height: 1 };
  }
  const safeMax = Math.max(1, Math.floor(maxDimension));
  const longest = Math.max(width, height);
  if (longest <= safeMax) {
    return { width: Math.round(width), height: Math.round(height) };
  }
  const scale = safeMax / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/**
 * Infers a normalized MIME type from file.type or filename extension.
 */
export function inferUploadMimeType(filename: string, providedMime?: string): string {
  const normalizedProvided = (providedMime || '').trim().toLowerCase();
  if (normalizedProvided) {
    if (normalizedProvided === 'image/jpg') return 'image/jpeg';
    return normalizedProvided;
  }
  const lower = (filename || '').toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return '';
}

function replaceExtensionWithJpg(filename: string): string {
  const clean = filename.trim() || 'certificate';
  const dotIdx = clean.lastIndexOf('.');
  const base = dotIdx > 0 ? clean.slice(0, dotIdx) : clean;
  return `${base}.jpg`;
}

function loadImageFromFile(file: File): Promise<{ img: HTMLImageElement; revoke: () => void }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, revoke: () => URL.revokeObjectURL(objectUrl) });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Unable to read image file for optimization. Please try another image.'));
    };
    img.src = objectUrl;
  });
}

function encodeCanvasAsJpeg(
  img: HTMLImageElement,
  width: number,
  height: number,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Browser canvas is unavailable for image optimization.'));
      return;
    }
    // Fill white background so transparent PNGs render crisply as JPEG
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to optimize certificate image.'));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      quality
    );
  });
}

/**
 * Automatically optimizes large JPG/PNG/WEBP certificate or document images in the browser
 * so multipart uploads stay strictly under Vercel's 4.5 MB serverless request payload limit.
 * PDF files are passed through untouched for standard size validation.
 */
export async function optimizeUploadFile(
  file: File,
  opts?: {
    maxBytes?: number;
    targetBytes?: number;
    maxPickBytes?: number;
  }
): Promise<OptimizeUploadFileResult> {
  const maxBytes = opts?.maxBytes ?? MAX_CERT_UPLOAD_BYTES;
  const targetBytes = opts?.targetBytes ?? Math.floor(3.2 * 1024 * 1024);
  const maxPickBytes = opts?.maxPickBytes ?? MAX_CLIENT_IMAGE_PICK_BYTES;
  const effectiveMime = inferUploadMimeType(file.name, file.type);

  if (!COMPRESSIBLE_IMAGE_MIMES.has(effectiveMime)) {
    return {
      file,
      compressed: false,
      originalBytes: file.size,
      finalBytes: file.size,
    };
  }

  if (file.size > maxPickBytes) {
    throw new Error(
      `Image is too large (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please select an image under ${Math.round(
        maxPickBytes / (1024 * 1024)
      )} MB.`
    );
  }

  if (file.size <= targetBytes) {
    return {
      file,
      compressed: false,
      originalBytes: file.size,
      finalBytes: file.size,
    };
  }

  const { img, revoke } = await loadImageFromFile(file);
  try {
    const attempts: Array<{ maxDim: number; quality: number }> = [
      { maxDim: 2400, quality: 0.86 },
      { maxDim: 2100, quality: 0.78 },
      { maxDim: 1800, quality: 0.7 },
      { maxDim: 1500, quality: 0.62 },
      { maxDim: 1200, quality: 0.52 },
    ];

    let bestBlob: Blob | null = null;
    for (const step of attempts) {
      const dims = computeScaledDimensions(img.naturalWidth, img.naturalHeight, step.maxDim);
      const blob = await encodeCanvasAsJpeg(img, dims.width, dims.height, step.quality);
      bestBlob = blob;
      if (blob.size <= targetBytes) {
        break;
      }
    }

    if (!bestBlob || bestBlob.size > maxBytes) {
      throw new Error(
        'Image could not be optimized under the 4 MB upload limit. Please resize the image or save as a smaller JPG.'
      );
    }

    const optimizedFile = new File([bestBlob], replaceExtensionWithJpg(file.name), {
      type: 'image/jpeg',
      lastModified: file.lastModified || Date.now(),
    });

    return {
      file: optimizedFile,
      compressed: true,
      originalBytes: file.size,
      finalBytes: optimizedFile.size,
    };
  } finally {
    revoke();
  }
}
