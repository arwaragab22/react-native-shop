import AccountHeader from "@/components/my-account/components/AccountHeader";
import PasswordForm from "@/components/my-account/components/PasswordForm";
import ProfileForm from "@/components/my-account/components/ProfileForm";
import { useAccountForm } from "@/components/my-account/hooks/useAccountForm";

export default function MyAccount() {
  const account = useAccountForm();

  if (!account.authInitialized || !account.user) return null;

  return (
    <div className="min-h-full bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 pt-2 xl:px-0">
        <AccountHeader />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ProfileForm
            profileForm={account.profileForm}
            profileLoading={account.profileLoading}
            profileNeedsReauth={account.profileNeedsReauth}
            saveProfile={account.saveProfile}
          />
          <PasswordForm
            passwordForm={account.passwordForm}
            passwordLoading={account.passwordLoading}
            passwordNeedsReauth={account.passwordNeedsReauth}
            savePassword={account.savePassword}
          />
        </div>
      </div>
    </div>
  );
}
