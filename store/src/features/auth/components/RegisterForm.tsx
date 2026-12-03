
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Input from "../../../components/ui/Input";
import AuthBanner from "./AuthBanner";
import * as z from "zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import Button from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "@/store/auth/authThunk";
import { useAppDispatch } from "@/store/store";
import { toast } from "sonner";
import { useAppSelector } from "@/store/store";
import { Link, useNavigate } from "react-router";
import { LanguageSwitch } from "@/components/layout/Header";

const createRegisterSchema = (t: (key: string) => string) =>
  z.object({
    name: z
      .string({ error: t("register.nameRequired") })
      .min(1, { error: t("register.nameRequired") }),
    email: z
      .string()
      .min(1, { error: t("register.emailRequired") })
      .pipe(z.email({ error: t("register.emailInvalid") })),
    password: z
      .string({ error: t("register.passwordRequired") })
      .min(6, { error: t("register.passwordMin") }),
  });

export type UserRegister = z.infer<ReturnType<typeof createRegisterSchema>>;

function RegisterForm() {
  const loading = useAppSelector(state => state.auth.loading)
  const { t } = useTranslation();
  const schema = useMemo(() => createRegisterSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserRegister>({
    resolver: zodResolver(schema),
  });
  const dispatch = useAppDispatch()
const navigate = useNavigate();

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

  const onSubmit: SubmitHandler<UserRegister> = (data) => {
    dispatch(registerUser(data)).unwrap().then(() => {
      toast.success(t("register.success"));      navigate("/");
      
    })
      .catch(() => {
        toast.error(t("register.error"), { className: 'bg-red-500 text-white' });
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
            {t("register.title")}
          </h1>
          <form
            className="mt-8 flex flex-col gap-4 px-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Input
              type="text"
              label="name"
              labelText={t("register.nameLabel")}
              register={register}
              required={true}
              placeholder={t("register.namePlaceholder")}
              error={errors.name?.message}
            />
            <Input
              required
              type="email"
              label="email"
              labelText={t("register.emailLabel")}
              register={register}
              placeholder={t("register.emailPlaceholder")}
              error={errors.email?.message}
            />
            <Input
              type="password"
              label="password"
              labelText={t("register.passwordLabel")}
              register={register}
              required={true}
              placeholder={t("register.passwordPlaceholder")}
              error={errors.password?.message}
            />
            <Button type="submit" loading={loading} variant="primary" size="lg" loadingText={t("register.submitLoading")}>
              {t("register.submit")}
            </Button>
            <p className="text-center text-sm text-gray-600">
              {t("register.hasAccount")}{" "}
              <Link to="/login" className="font-medium text-blue-600 hover:underline">
                {t("register.signIn")}
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="relative hidden h-full w-1/2 overflow-hidden md:block">
        <AuthBanner className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  );
}

export default RegisterForm;
