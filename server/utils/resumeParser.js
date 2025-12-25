import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

// Now you can use 'pdf' as a function normally
export const parsePDF = async (dataBuffer) => {
    try {
        const data = await pdf(dataBuffer);
        return data.text;
    } catch (error) {
        console.error("PDF Parsing Error:", error);
        throw error;
    }
};