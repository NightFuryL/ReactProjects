import { EditProfileForm } from "@/features/edit-profile";
import { UserProfile } from "@/entities/user";

export function EditProfilePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Редагування профілю
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Керуйте своїми особистими даними, контактами та списком навичок
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <UserProfile />
        </div>
        <div className="lg:col-span-2">
          <EditProfileForm />
        </div>
      </div>
    </div>
  );
}
