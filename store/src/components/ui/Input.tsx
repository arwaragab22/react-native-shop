import type { FieldPath, FieldValues, UseFormRegister } from "react-hook-form";
import { Eye, EyeOff } from 'lucide-react';
import React from "react";
import { useTranslation } from "react-i18next";

type InputProps <T extends FieldValues>= {
  label: FieldPath<T>
  labelText: string
  register: UseFormRegister<T>
  required?: boolean,
  type?: string,
  placeholder?: string;
  error: string | undefined;
}
function Input<T extends FieldValues>(inputProps: InputProps<T>) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = React.useState(false);
  const [showPasswordInput, setShowPasswordInput] = React.useState(false);
  const isPassword = inputProps.type === "password";

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-800">{inputProps.labelText}</label>
      <div className="relative">
        <input
          type={isPassword ? (showPassword ? "text" : "password") : inputProps.type}
          {...inputProps.register(inputProps.label, {
            required: inputProps.required, onChange:(e) => {
            if (isPassword) {
             if (e.target.value.length > 0) {
                setShowPasswordInput(true);
              }
             else {
                setShowPasswordInput(false);
                setShowPassword(false);
              }
            }


          }})}
          placeholder={inputProps.placeholder}
          className={`w-full rounded-md border border-gray-300 p-2 ${isPassword ? "pe-10" : ""} ${inputProps.error ? "border-red-600" : ""}`}
        />
        {isPassword && showPasswordInput && (
          <button
            type="button"
            className="absolute end-2 top-1/2 -translate-y-1/2 text-gray-400"
            aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
            onClick={() => setShowPassword(!showPassword)}
          >
            {!showPassword ? <EyeOff className="cursor-pointer" /> : <Eye className="cursor-pointer" />}
          </button>
        )}
      </div>
      {inputProps.error && <p role="alert" className="text-sm text-red-600">{inputProps.error}</p>}
    </div>
  )
}

export default Input
