
import { diskStorage } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';

export const fileUploadOptions = {
    storage: diskStorage({
        destination: './uploads/items',

        filename: (req, file, callback) => {
            const uniqueName = randomUUID();
            const extension = extname(file.originalname).toLowerCase();

            callback(null, `${uniqueName}${extension}`);
        },
    }),

    fileFilter: (
        req: any,
        file: Express.Multer.File,
        callback: (error: Error | null, acceptFile: boolean) => void,
    ) => {
        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(
                new Error('Format foto harus JPG, PNG, atau WEBP'),
                false,
            );
        }

        callback(null, true);
    },

    limits: {
        fileSize: 5 * 1024 * 1024,
    },
};
