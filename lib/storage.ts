import fs from 'fs';
import path from 'path';

// Private storage directory strictly outside public folder
const STORAGE_DIR = path.resolve(process.cwd(), 'storage', 'resumes');

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function saveResumeFile(file: File): Promise<{
  filePath: string;
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('Resume file exceeds maximum limit of 5 MB.');
  }

  const mimeType = file.type || 'application/pdf';
  if (!ALLOWED_MIME_TYPES.includes(mimeType) && !file.name.match(/\.(pdf|docx?)$/i)) {
    throw new Error('Only PDF and DOC/DOCX documents are permitted.');
  }

  const extension = path.extname(file.name).toLowerCase() || '.pdf';
  const safeExtension = ['.pdf', '.doc', '.docx'].includes(extension) ? extension : '.pdf';
  const randomFileName = `${crypto.randomUUID()}${safeExtension}`;
  const targetPath = path.join(STORAGE_DIR, randomFileName);

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Magic bytes basic verification for PDF (%PDF-)
  if (safeExtension === '.pdf') {
    const header = buffer.subarray(0, 4).toString('ascii');
    if (header !== '%PDF') {
      throw new Error('Invalid PDF format: file header signature mismatch.');
    }
  }

  // Best-effort local disk write (skipped on read-only serverless filesystems like Vercel)
  try {
    if (!fs.existsSync(STORAGE_DIR)) {
      fs.mkdirSync(STORAGE_DIR, { recursive: true });
    }
    fs.writeFileSync(targetPath, buffer);
  } catch (err: any) {
    if (err?.code !== 'EROFS' && err?.code !== 'EACCES') {
      console.warn('[storage] Optional local disk write skipped:', err?.message);
    }
  }

  const relativePath = path.join('storage', 'resumes', randomFileName);

  return {
    filePath: relativePath,
    originalName: file.name,
    mimeType,
    size: file.size,
    buffer,
  };
}

export function getResumeFileBuffer(relativeFilePath: string): {
  buffer: Buffer;
  fileName: string;
} {
  const normalized = path.normalize(relativeFilePath).replace(/^(\.\.[\/\\])+/, '');
  const absolutePath = path.resolve(process.cwd(), normalized);

  if (!absolutePath.startsWith(STORAGE_DIR)) {
    throw new Error('Access denied: unauthorized storage path.');
  }

  if (!fs.existsSync(absolutePath)) {
    throw new Error('Resume file not found on disk.');
  }

  const buffer = fs.readFileSync(absolutePath);
  return {
    buffer,
    fileName: path.basename(absolutePath),
  };
}
