export const encryptData = (data: string, password: string): string => {
  try {
    const encrypted = window.CryptoJS.AES.encrypt(data, password).toString();
    return encrypted;
  } catch (error) {
    console.error("Encryption Error:", error);
    throw new Error("เกิดข้อผิดพลาดในการเข้ารหัส");
  }
};

export const generateKey = (): string => {
    // Helper to suggest a strong key if needed (not currently used in UI but good utility)
    return window.CryptoJS.lib.WordArray.random(32).toString(); 
};