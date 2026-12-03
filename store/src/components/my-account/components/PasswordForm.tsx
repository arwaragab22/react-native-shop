import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import type { PasswordValues, useAccountForm } from "@/components/my-account/hooks/useAccountForm";
import { useTranslation } from "react-i18next";

type PasswordFormProps = Pick<
  ReturnType<typeof useAccountForm>,
  "passwordForm" | "passwordLoading" | "passwordNeedsReauth" | "savePassword"
>;

export default function PasswordForm({
  passwordForm,
  passwordLoading,
  passwordNeedsReauth,
  savePassword,
}: PasswordFormProps) {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = passwordForm;

  return (
    <section className="rounded-2xl border border-black/10 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-black">{t("account.passwordTitle")}</h2>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit(savePassword)} noValidate>
        <Input<PasswordValues>
          type="password"
          label="password"
          labelText={t("account.passwordLabel")}
          register={register}
          required
          placeholder={t("account.passwordPlaceholder")}
          error={errors.password?.message}
        />
        {passwordNeedsReauth ? (
          <>
            <Input<PasswordValues>
              type="password"
              label="currentPassword"
              labelText={t("account.currentPasswordLabel")}
              register={register}
              required
              placeholder={t("account.currentPasswordPlaceholder")}
              error={errors.currentPassword?.message}
            />
            <p className="text-sm text-black/55">{t("account.currentPasswordHint")}</p>
          </>
        ) : null}
        <Button
          type="submit"
          loading={passwordLoading}
          variant="primary"
          size="lg"
          loadingText={t("account.saving")}
        >
          {t("account.savePassword")}
        </Button>
      </form>
    </section>
  );
}
