export interface GiftData {
  to: string;
  message: string;
  sender?: string;
  isAnonymous: boolean;
  theme: 'pink' | 'purple' | 'blue';
}

export const encodeGift = (data: GiftData): string => {
  try {
    const jsonStr = JSON.stringify(data);
    // Base64 encode, then make it URL safe
    return btoa(encodeURIComponent(jsonStr));
  } catch (e) {
    console.error("Failed to encode gift", e);
    return "";
  }
};

export const decodeGift = (hash: string): GiftData | null => {
  try {
    const base64 = hash.replace("#gift=", "");
    const jsonStr = decodeURIComponent(atob(base64));
    return JSON.parse(jsonStr) as GiftData;
  } catch (e) {
    return null;
  }
};
