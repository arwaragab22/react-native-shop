import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, type SubmitHandler, type UseFormRegisterReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import * as z from "zod";

const EGYPTIAN_MOBILE = /^(?:\+20|0020|0)1[0125]\d{8}$/;

function normalizeMobile(value: string) {
  return value
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[\s()-]/g, "");
}

const createShippingSchema = (t: (key: string) => string) =>
  z.object({
    fullName: z.string().trim().min(1, { error: t("checkout.errors.fullName") }),
    mobile: z
      .string()
      .trim()
      .min(1, { error: t("checkout.errors.mobile") })
      .refine((value) => EGYPTIAN_MOBILE.test(normalizeMobile(value)), {
        error: t("checkout.errors.mobileFormat"),
      }),
    address: z.string().trim().min(1, { error: t("checkout.errors.address") }),
    city: z.string().trim().min(1, { error: t("checkout.errors.city") }),
    notes: z.string(),
  });

export type ShippingValues = z.infer<ReturnType<typeof createShippingSchema>>;

type ShippingFormProps = {
  formId: string;
  onSubmit: (values: ShippingValues) => void;
};

function ShippingForm({ formId, onSubmit }: ShippingFormProps) {
  const { t } = useTranslation();
  const schema = useMemo(() => createShippingSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      mobile: "",
      address: "",
      city: "",
      notes: "",
    },
  });

  const submit: SubmitHandler<ShippingValues> = (values) => {
    onSubmit({ ...values, mobile: normalizeMobile(values.mobile) });
  };

  return (
    <section className="rounded-[20px] border border-black/10 px-5 py-5 sm:px-6">
      <h2 className="text-xl font-bold text-black sm:text-2xl">{t("checkout.shippingTitle")}</h2>
      <form id={formId} noValidate onSubmit={handleSubmit(submit)} className="mt-5 grid gap-4">
        <Field
          id="checkout-full-name"
          label={t("checkout.fullName")}
          error={errors.fullName?.message}
          autoComplete="name"
          placeholder={t("checkout.fullNamePlaceholder")}
          registration={register("fullName")}
        />
        <Field
          id="checkout-mobile"
          label={t("checkout.mobile")}
          error={errors.mobile?.message}
          autoComplete="tel"
          inputMode="tel"
          dir="ltr"
          placeholder={t("checkout.mobilePlaceholder")}
          registration={register("mobile")}
        />
        <Field
          id="checkout-address"
          label={t("checkout.address")}
          error={errors.address?.message}
          autoComplete="street-address"
          placeholder={t("checkout.addressPlaceholder")}
          registration={register("address")}
          multiline
        />
        <Field
          id="checkout-city"
          label={t("checkout.city")}
          error={errors.city?.message}
          autoComplete="address-level2"
          placeholder={t("checkout.cityPlaceholder")}
          registration={register("city")}
        />
        <Field
          id="checkout-notes"
          label={t("checkout.notes")}
          hint={t("checkout.optional")}
          error={errors.notes?.message}
          placeholder={t("checkout.notesPlaceholder")}
          registration={register("notes")}
          multiline
        />
      </form>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "tel" | "text";
  dir?: "ltr" | "rtl";
  multiline?: boolean;
  registration: UseFormRegisterReturn;
};

function Field({
  id,
  label,
  hint,
  error,
  placeholder,
  autoComplete,
  inputMode = "text",
  dir,
  multiline = false,
  registration,
}: FieldProps) {
  const errorId = `${id}-error`;
  const className = `w-full rounded-xl border bg-white px-4 text-sm text-black outline-none placeholder:text-black/35 focus-visible:border-black ${
    multiline ? "min-h-24 py-3" : "h-12"
  } ${error ? "border-red-600" : "border-black/10"}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-black">
        {label}
        {hint ? <span className="ms-2 font-normal text-black/45">{hint}</span> : null}
      </label>
      {multiline ? (
        <textarea
          id={id}
          placeholder={placeholder}
          autoComplete={autoComplete}
          dir={dir}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={className}
          {...registration}
        />
      ) : (
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          dir={dir}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={className}
          {...registration}
        />
      )}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default ShippingForm;
