'use client';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

type FormTextareaProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
};

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  maxLength,
  rows = 3,
}: FormTextareaProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          <Textarea
            {...field}
            id={name}
            rows={rows}
            placeholder={placeholder}
            maxLength={maxLength}
            aria-invalid={fieldState.invalid}
          />
          {(fieldState.invalid || maxLength) && (
            <div className='flex items-start gap-4'>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              {maxLength && (
                <FieldDescription className='ml-auto shrink-0 text-xs'>
                  {field.value?.length ?? 0}/{maxLength}
                </FieldDescription>
              )}
            </div>
          )}
        </Field>
      )}
    />
  );
}
