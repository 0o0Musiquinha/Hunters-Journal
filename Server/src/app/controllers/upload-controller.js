import multer from 'multer';
import * as fs from 'node:fs';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/img')
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + '-' + Date.now());
    }

})

const upload = multer({
    storage: storage
})

export default upload;