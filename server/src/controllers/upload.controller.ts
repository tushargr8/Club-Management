import { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { cloudinary, cloudinaryConfigured } from '../config/cloudinary';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { asyncHandler } from '../utils/asyncHandler';

// Multer setup — memory storage for Cloudinary, disk for local fallback
const storage = cloudinaryConfigured
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (_req, _file, cb) => {
        const uploadDir = path.join(__dirname, '../../uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
      },
      filename: (_req, file, cb) => {
        const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        cb(null, `${unique}${path.extname(file.originalname)}`);
      },
    });

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|avif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb(new ApiError(400, 'Only image files are allowed'));
  },
});

// POST /api/v1/upload/image
export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded');

  if (cloudinaryConfigured) {
    // Stream buffer to Cloudinary
    const result = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'realmadrid', resource_type: 'image', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
        (err, result) => {
          if (err || !result) reject(err || new Error('Upload failed'));
          else resolve(result as { secure_url: string; public_id: string });
        },
      );
      stream.end(req.file!.buffer);
    });

    return res.json(ApiResponse.success('Image uploaded to Cloudinary', { url: result.secure_url, publicId: result.public_id }));
  }

  // Local fallback
  const localFile = req.file as Express.Multer.File & { filename: string };
  const url = `/uploads/${localFile.filename}`;
  return res.json(ApiResponse.success('Image uploaded locally', { url, publicId: localFile.filename }));
});
