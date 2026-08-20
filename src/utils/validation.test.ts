import { validatePhone } from './validation';

describe('validatePhone', () => {
  it('принимает номер в формате +7XXXXXXXXXX', () => {
    expect(validatePhone('+79261234567')).toBeNull();
  });

  it('принимает номер в формате 8XXXXXXXXXX', () => {
    expect(validatePhone('89261234567')).toBeNull();
  });

  it('принимает номер с пробелами, скобками и дефисами', () => {
    expect(validatePhone('+7 (926) 123-45-67')).toBeNull();
  });

  it('отклоняет слишком короткий номер', () => {
    expect(validatePhone('12345')).not.toBeNull();
  });

  it('отклоняет номер без кода страны/оператора (11 цифр, но не начинается с 7 или 8)', () => {
    expect(validatePhone('99261234567')).not.toBeNull();
  });

  it('отклоняет пустую строку', () => {
    expect(validatePhone('')).not.toBeNull();
  });

  it('отклоняет номер с буквами вместо цифр', () => {
    expect(validatePhone('+7abcd123456')).not.toBeNull();
  });

  it('возвращает понятный текст ошибки', () => {
    expect(validatePhone('123')).toBe('Введите номер в формате +7XXXXXXXXXX или 8XXXXXXXXXX');
  });
});
