import * as QRCode from "qrcode";

export const generateQrCode = async (dataToEncode: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    QRCode.toBuffer(dataToEncode, (err, buffer) => {
      if (err) {
        reject(err);
      } else {
        resolve(buffer.toString("base64"));
      }
    });
  });
};
