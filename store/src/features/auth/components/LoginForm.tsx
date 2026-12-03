import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Input from "../../../components/ui/Input";
import AuthBanner from "./AuthBanner";
import * as z from "zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import Button from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginuser } from "@/store/auth/authThunk";
import { useAppDispatch } from "@/store/store";
import { toast } from "sonner";
import { useAppSelector } from "@/store/store";
import { Link, useNavigate } from "react-router";
import { LanguageSwitch } from "@/components/layout/Header";

const createLoginSchema = (t: (key: string) => string) =>
  z.object({
    email: z
      .string()
      .min(1, { error: t("login.emailRequired") })
      .pipe(z.email({ error: t("login.emailInvalid") })),
    password: z
      .string({ error: t("login.passwordRequired") })
      .min(6, { error: t("login.passwordMin") }),
  });

export type UserLogin = z.infer<ReturnType<typeof createLoginSchema>>;

function LoginForm() {
  const loading = useAppSelector(state => state.auth.loading)
  const navigate = useNavigate();
  const { t } = useTranslation();
  const schema = useMemo(() => createLoginSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserLogin>({
    resolver: zodResolver(schema),
  });
  const dispatch = useAppDispatch()

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;
    };
  }, []);

  const onSubmit: SubmitHandler<UserLogin> = (data) => {
    dispatch(loginuser(data)).unwrap().then(() => {
      toast.success(t("login.success"), {
        onAutoClose: () => navigate("/"),
        duration: 2000,
      });
    })
      .catch(() => {
        toast.error(t("login.error"), { className: 'bg-red-500 text-white' });
      })
  };

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-mist-50">
      <div className="absolute end-4 top-4 z-10">
        <LanguageSwitch />
      </div>
      <div className="flex h-full w-full flex-col items-center justify-center px-4 md:w-1/2 md:px-0">
        <div className="w-full max-w-full md:max-w-[500px]">
          <h1 className="text-center text-3xl font-bold">
            {t("login.title")}
          </h1>
          <form
            className="mt-8 flex flex-col gap-4 px-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Input
              required
              type="email"
              label="email"
              labelText={t("login.emailLabel")}
              register={register}
              placeholder={t("login.emailPlaceholder")}
              error={errors.email?.message}
            />
            <Input
              type="password"
              label="password"
              labelText={t("login.passwordLabel")}
              register={register}
              required={true}
              placeholder={t("login.passwordPlaceholder")}
              error={errors.password?.message}
            />
            <Button type="submit" loading={loading} variant="primary" size="lg" loadingText={t("login.submitLoading")}>
              {t("login.submit")}
            </Button>
            <p className="text-center text-sm text-gray-600">
              {t("login.noAccount")}{" "}
              <Link to="/register" className="font-medium text-blue-600 hover:underline">
                {t("login.register")}
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="relative hidden h-full w-1/2 md:block">
        <AuthBanner className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}

export default LoginForm;
