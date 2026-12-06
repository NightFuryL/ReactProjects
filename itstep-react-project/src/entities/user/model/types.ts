export interface PhoneItem {
  number: string;
}

export interface LanguageItem {
  value: string;
  label: string;
}

export interface SocialItem {
  name: string;
  url: string;
}

export interface UserProfileData {
  fullName: string;
  group?: string;
  specialty: string;
  phone?: string;
  email: string;
  city: string;
  isOnline?: boolean;
  phones?: PhoneItem[];
  languages?: LanguageItem[];
  socials?: SocialItem[];
}
