import { v2 as cloudinary } from 'cloudinary';
import { env } from './env';
import { logger } from '../utils/logger';

let cloudinaryConfigured = false;

if (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
  cloudinaryConfigured = true;
  logger.info('Cloudinary configured successfully');
} else {
  logger.warn('Cloudinary credentials not found — falling back to local disk storage');
}

export { cloudinary, cloudinaryConfigured };
