import { describe, expect, it } from 'vitest';
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from './validations';

describe('signUpSchema', () => {
  const valid = {
    fullName: 'Sara Khan',
    email: 'sara@example.com',
    password: 'abc12345',
  };

  it('accepts a valid name, email and password', () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true);
  });

  it('trims spaces around the name', () => {
    const result = signUpSchema.safeParse({ ...valid, fullName: '  Sara Khan  ' });
    expect(result.data?.fullName).toBe('Sara Khan');
  });

  it('rejects a name with only spaces', () => {
    expect(signUpSchema.safeParse({ ...valid, fullName: '   ' }).success).toBe(false);
  });

  it('rejects a one-letter name', () => {
    expect(signUpSchema.safeParse({ ...valid, fullName: 'S' }).success).toBe(false);
  });

  it('rejects an invalid email', () => {
    expect(signUpSchema.safeParse({ ...valid, email: 'sara' }).success).toBe(false);
  });

  it('rejects a password shorter than 8 characters', () => {
    const result = signUpSchema.safeParse({ ...valid, password: 'abc1234' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['password']);
  });

  it('accepts a password of exactly 8 characters', () => {
    expect(signUpSchema.safeParse({ ...valid, password: 'abcd1234' }).success).toBe(true);
  });
});

describe('signInSchema', () => {
  const valid = { email: 'sara@example.com', password: 'abc12345' };

  it('accepts a valid email and password', () => {
    expect(signInSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an empty password', () => {
    expect(signInSchema.safeParse({ ...valid, password: '' }).success).toBe(false);
  });

  it('accepts a short password so older accounts can still sign in', () => {
    expect(signInSchema.safeParse({ ...valid, password: 'abc' }).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    expect(signInSchema.safeParse({ ...valid, email: 'sara@' }).success).toBe(false);
  });
});

describe('forgotPasswordSchema', () => {
  it('accepts a valid email', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'sara@example.com' }).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'not-an-email' }).success).toBe(false);
  });
});

describe('resetPasswordSchema', () => {
  it('accepts matching passwords', () => {
    const result = resetPasswordSchema.safeParse({
      password: 'abc12345',
      confirmPassword: 'abc12345',
    });
    expect(result.success).toBe(true);
  });

  it('rejects different passwords and shows the error on confirmPassword', () => {
    const result = resetPasswordSchema.safeParse({
      password: 'abc12345',
      confirmPassword: 'abc12346',
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['confirmPassword']);
  });

  it('rejects a new password shorter than 8 characters', () => {
    const result = resetPasswordSchema.safeParse({
      password: 'abc1234',
      confirmPassword: 'abc1234',
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(['password']);
  });
});
