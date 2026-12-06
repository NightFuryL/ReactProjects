export { UserProfile, type UserProfileProps } from "./ui/UserProfile";
export { StudentCard } from "./ui/StudentCard";
export { userApi } from "./api/userApi";
export {
  selectUserProfile,
  selectUserState,
  selectUserStatus,
} from "./model/selectors";
export {
  default as userReducer,
  fetchUserProfileThunk,
  resetUserProfile,
  setUserProfile,
  updateProfile,
  updateUserProfileThunk,
} from "./model/userSlice";
export type {
  LanguageItem,
  PhoneItem,
  SocialItem,
  UserProfileData,
} from "./model/types";
