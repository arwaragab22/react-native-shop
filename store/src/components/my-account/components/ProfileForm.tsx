import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import type { ProfileValues, useAccountForm } from "@/components/my-account/hooks/useAccountForm";
import { useTranslation } from "react-i18next";
import { Controller } from "react-hook-form";

type ProfileFormProps = Pick<
  ReturnType<typeof useAccountForm>,
  "profileForm" | "profileLoading" | "profileNeedsReauth" | "saveProfile"
>;

export default function ProfileForm({
  profileForm,
  profileLoading,
  profileNeedsReauth,
  saveProfile,
}: ProfileFormProps) {
  const { t } = useTranslation();
  const { control, register, handleSubmit, formState: { errors } } = profileForm;

  return (
    <section className="rounded-2xl border border-black/10 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-black">{t("account.profileTitle")}</h2>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(saveProfile)} noValidate>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-800" htmlFor="account-name">
                {t("account.nameLabel")}
              </label>
              <input
                {...field}
                id="account-name"
                type="text"
                value={field.value ?? ""}
                placeholder={t("account.namePlaceholder")}
                className={`w-full rounded-md border border-gray-300 p-2 ${errors.name ? "border-red-600" : ""}`}
              />
              {errors.name?.message ? (
                <p role="alert" className="text-sm text-red-600">{errors.name.message}</p>
              ) : null}
            </div>
          )}
        />
        <Input<ProfileValues>
          type="email"
          label="email"
          labelText={t("account.emailLabel")}
          register={register}
          required
          placeholder={t("account.emailPlaceholder")}
          error={errors.email?.message}
        />
        <p className="text-sm text-black/55">{t("account.emailHint")}</p>
        {profileNeedsReauth ? (
          <Input<ProfileValues>
            type="password"
            label="currentPassword"
            labelText={t("account.currentPasswordLabel")}
            register={register}
            required
            placeholder={t("account.currentPasswordPlaceholder")}
            error={errors.currentPassword?.message}
          />
        ) : null}
        {profileNeedsReauth ? (
          <p className="text-sm text-black/55">{t("account.currentPasswordHint")}</p>
        ) : null}
        <Button
          type="submit"
          loading={profileLoading}
          variant="primary"
          size="lg"
          loadingText={t("account.saving")}
        >
          {t("account.saveProfile")}
        </Button>
      </form>
    </section>
  );
}
