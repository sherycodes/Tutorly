'use client';

import { createCompanion } from '@/app/(app)/companions/actions';
import {
  DURATION_OPTIONS,
  DURATIONS,
  SUBJECT_OPTIONS,
  SUBJECTS,
  TEACHING_STYLE_OPTIONS,
  TEACHING_STYLES,
  VOICE_OPTIONS,
  VOICES,
} from '@/lib/constants';
import { type CompanionInput, companionSchema } from '@/lib/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '../shared/form-field';
import { FormSelect } from '../shared/form-select';
import { FormSwitch } from '../shared/form-switch';
import { FormTextarea } from '../shared/form-textarea';
import { Button } from '../ui/button';

export function CompanionForm() {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const form = useForm<CompanionInput>({
    resolver: zodResolver(companionSchema),
    defaultValues: {
      name: '',
      topic: '',
      subject: SUBJECTS[0],
      voice: VOICES[0],
      style: TEACHING_STYLES[0],
      durationMinutes: DURATIONS[0],
      isPublic: false,
    },
    mode: 'onTouched',
  });

  function onSubmit(data: CompanionInput) {
    setServerError(undefined);
    startTransition(async () => {
      const result = await createCompanion(data);
      if (result?.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          form.setError(key as keyof CompanionInput, { message: messages[0] });
        }
        return;
      }

      if (result?.error) {
        setServerError(result.error);
        return;
      }
    });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className='space-y-4'
    >
      <FormField
        control={form.control}
        name='name'
        label='Name'
        placeholder='e.g. Neura the Brainy Explorer'
        autoComplete='off'
      />
      <FormTextarea
        control={form.control}
        name='topic'
        label='Topic'
        placeholder='e.g. Derivatives and integrals, explained with simple examples'
        maxLength={200}
      />
      <div className='grid gap-4 sm:grid-cols-2'>
        <FormSelect
          control={form.control}
          name='subject'
          label='Subject'
          options={SUBJECT_OPTIONS}
        />
        <FormSelect
          control={form.control}
          name='voice'
          label='Voice'
          options={VOICE_OPTIONS}
        />
        <FormSelect
          control={form.control}
          name='style'
          label='Teaching style'
          options={TEACHING_STYLE_OPTIONS}
        />
        <FormSelect
          control={form.control}
          name='durationMinutes'
          label='Session length'
          options={DURATION_OPTIONS}
        />
      </div>

      <FormSwitch
        control={form.control}
        name='isPublic'
        label='Make it public'
        description='Other users can find and use it in the library. Your notes always stay private.'
      />

      {serverError && <p className='text-sm text-destructive'>{serverError}</p>}

      <Button type='submit' className='w-full' disabled={isPending}>
        {isPending ? 'Creating companion…' : 'Create companion'}
      </Button>
    </form>
  );
}
