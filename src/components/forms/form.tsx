"use client"

import * as React from "react"
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
} from "react-hook-form"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
// import { Label } from "@/components/ui/label" // We'll implement inline style as per spec or create label if needed.

const Form = FormProvider

type FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
    label?: string
    helperText?: string
    className?: string
} & ControllerProps<TFieldValues, TName>

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  className,
  label,
  helperText,
  ...props
}: FormFieldProps<TFieldValues, TName>) => {
  return (
    <Controller
      {...props}
      render={({ field, fieldState, formState }) => (
        <div className={cn("space-y-2", className)}>
            {label && (
                <label 
                    htmlFor={field.name}
                    className="text-xs font-bold uppercase tracking-widest text-[#AAAAAA] select-none"
                >
                    {label}
                </label>
            )}
            
            <div className="relative">
                {/* Check if render is function and call it */}
                {props.render({ field, fieldState, formState })}
            </div>

            {helperText && !fieldState.error && (
                <p className="text-xs text-text-muted px-1">{helperText}</p>
            )}

            <AnimatePresence mode="wait">
                {fieldState.error && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-xs font-medium text-destructive px-1"
                    >
                        {fieldState.error.message}
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
      )}
    />
  )
}

export { Form, FormField }
