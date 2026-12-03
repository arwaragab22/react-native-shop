import { useAuth } from "@/features/auth/hooks/useAuth";
import { updateUserPassword, updateUserProfile } from "@/store/auth/authThunk";
import { useAppDispatch } from "@/store/store";
import type { loadingState } from "@/store/Types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import * as z from "zod";

const createProfileSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(1, { error: t("account.nameRequired") }),
    email: z
      .string()
      .min(1, { error: t("account.emailRequired") })
      .pipe(z.email({ error: t("account.emailInvalid") })),
    currentPassword: z.string().optional(),
  });

const createPasswordSchema = (t: (key: string) => string) =>
  z.object({
    password: z
      .string()
      .min(1, { error: t("account.passwordRequired") })
      .min(6, { error: t("account.passwordMin") }),
    currentPassword: z.string().optional(),
  });

export type ProfileValues = z.infer<ReturnType<typeof createProfileSchema>>;
export type PasswordValues = z.infer<ReturnType<typeof createPasswordSchema>>;

function accountErrorMessage(code: string, t: (key: string) => string) {
  switch (code) {
    case "auth/requires-recent-login":
      return t("account.reauthRequired");
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return t("account.wrongPassword");
    case "auth/email-already-in-use":
      return t("account.emailInUse");
    case "auth/invalid-email":
      return t("account.emailInvalid");
    case "auth/weak-password":
      return t("account.passwordMin");
    default:
      return t("account.saveError");
  }
}

export function useAccountForm() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { user, authInitialized } = useAuth();
  const [profileLoading, setProfileLoading] = useState<loadingState>("idle");
  const [passwordLoading, setPasswordLoading] = useState<loadingState>("idle");
  const [profileNeedsReauth, setProfileNeedsReauth] = useState(false);
  const [passwordNeedsReauth, setPasswordNeedsReauth] = useState(false);

  const profileSchema = useMemo(() => createProfileSchema(t), [t]);
  const passwordSchema = useMemo(() => createPasswordSchema(t), [t]);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.displayName ?? "",
      email: user?.email ?? "",
      currentPassword: "",
    },
  });

  const profileEdited = useRef(false);

  useEffect(() => {
    const subscription = profileForm.watch((_values, info) => {
      if (info.type === "change") profileEdited.current = true;
    });
    return () => subscription.unsubscribe();
  }, [profileForm]);

  useEffect(() => {
    if (!user || profileEdited.current) return;
    profileForm.reset({
      name: user.displayName ?? "",
      email: user.email ?? "",
      currentPassword: "",
    });
  }, [profileForm, user]);

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      currentPassword: "",
    },
  });

  const saveProfile: SubmitHandler<ProfileValues> = async (data) => {
    if (profileNeedsReauth && !data.currentPassword) {
      profileForm.setError("currentPassword", { message: t("account.currentPasswordRequired") });
      return;
    }

    setProfileLoading("pending");
    try {
      const result = await dispatch(updateUserProfile({
        name: data.name,
        email: data.email,
        currentPassword: data.currentPassword,
      })).unwrap();
      setProfileNeedsReauth(false);
      profileForm.reset({
        name: result.displayName ?? data.name,
        email: result.email ?? "",
        currentPassword: "",
      });
      setProfileLoading("succeeded");
      toast.success(result.emailVerificationSent ? t("account.emailVerificationSent") : t("account.profileSaved"));

    } catch (code) {
      const errorCode = typeof code === "string" ? code : "unknown";
      if (errorCode === "auth/requires-recent-login") setProfileNeedsReauth(true);
      setProfileLoading("failed");
      toast.error(accountErrorMessage(errorCode, t));
    }
  };

  const savePassword: SubmitHandler<PasswordValues> = async (data) => {
    if (passwordNeedsReauth && !data.currentPassword) {
      passwordForm.setError("currentPassword", { message: t("account.currentPasswordRequired") });
      return;
    }

    setPasswordLoading("pending");
    try {
      await dispatch(updateUserPassword({
        password: data.password,
        currentPassword: data.currentPassword,
      })).unwrap();
      setPasswordNeedsReauth(false);
      passwordForm.reset({ password: "", currentPassword: "" });
      setPasswordLoading("succeeded");
      toast.success(t("account.passwordSaved"));
    } catch (code) {
      const errorCode = typeof code === "string" ? code : "unknown";
      console.log("Firebase Error:", code);

      if (errorCode === "auth/requires-recent-login") setPasswordNeedsReauth(true);
      setPasswordLoading("failed");
      toast.error(accountErrorMessage(errorCode, t));
    }
  };

  return {
    user,
    authInitialized,
    profileForm,
    passwordForm,
    profileLoading,
    passwordLoading,
    profileNeedsReauth,
    passwordNeedsReauth,
    saveProfile,
    savePassword,
  };
}
