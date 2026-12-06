import { useEffect } from "react";
import api from "../shared/api/client";
import { useAppDispatch, useAppSelector } from "@/shared/model/redux";
import { fetchUserProfileThunk } from "@/app/store/slices/userSlice";

export const fetchProfile = async () => {
  const response = await api.get("/api/update-profile");
  return response.data;
};

export interface UserProfileProps {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  specialty?: string;
}

export default function UserProfile({
  fullName: propFullName,
  phone: propPhone,
  email: propEmail,
  city: propCity,
  specialty: propSpecialty,
}: UserProfileProps) {
  const dispatch = useAppDispatch();
  const { profile, status } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUserProfileThunk());
    }
  }, [dispatch, status]);

  const fullName = propFullName || profile?.fullName || "Лев";
  const phoneNumbers = profile?.phones
    ?.map((entry: { number: string }) => entry.number)
    .filter((number: string) => number.trim());
  const phones =
    phoneNumbers && phoneNumbers.length > 0
      ? phoneNumbers
      : [propPhone || profile?.phone || "+380 12 345 67 89"];
  const email = propEmail || profile?.email || "lvumba@gmail.com";
  const city = propCity || profile?.city || "Одеса, Україна";
  const specialty =
    propSpecialty || profile?.specialty || "Fullstack Developer";

  return (
    <div className="profile-card">
      <div className="avatar-placeholder">
        {fullName ? fullName.charAt(0) : "Л"}
      </div>
      <h2>{fullName}</h2>
      <p className="specialty-badge">{specialty}</p>
      <div className="contact-info">
        <div className="contact-row">
          <span className="label">Телефон:</span>
          <span className="value flex flex-col items-end gap-1">
            {phones.map((phone: string, index: number) => (
              <span key={`${phone}-${index}`}>{phone}</span>
            ))}
          </span>
        </div>
        <div className="contact-row">
          <span className="label">Email:</span>
          <span className="value">{email}</span>
        </div>
        <div className="contact-row">
          <span className="label">Місто:</span>
          <span className="value">{city}</span>
        </div>
      </div>
    </div>
  );
}
