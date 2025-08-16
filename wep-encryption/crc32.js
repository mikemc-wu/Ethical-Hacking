import crc32 from 'buffer-crc32';

/**
 * @param {string | Buffer} messageToChecksum
 * @returns {Buffer}
 * */
export const crc32Checksum = (messageToChecksum) => crc32(messageToChecksum);