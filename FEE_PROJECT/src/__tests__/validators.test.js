import { validateLogin, validateRegister } from '../utils/validators';

const valid = {
  fullname: 'Riya Sharma',
  roll: '2410123456',
  email: 'riya@chitkara.edu.in',
  phone: '9876543210',
  club: 'chess',
  year: '2nd Year',
  pw: 'secret1',
  terms: true,
};

describe('validateRegister', () => {
  test('accepts a fully valid form', () => {
    expect(validateRegister(valid)).toEqual({});
  });

  test('rejects bad roll number, phone, email and short password', () => {
    const errors = validateRegister({
      ...valid,
      roll: '123',
      phone: '12345',
      email: 'nope',
      pw: '123',
    });
    expect(Object.keys(errors).sort()).toEqual(['email', 'phone', 'pw', 'roll']);
  });

  test('requires club, year and terms', () => {
    const errors = validateRegister({ ...valid, club: '', year: '', terms: false });
    expect(errors.club).toBeDefined();
    expect(errors.year).toBeDefined();
    expect(errors.terms).toBeDefined();
  });
});

describe('validateLogin', () => {
  test('requires identifier and a 6+ character password', () => {
    expect(validateLogin({ identifier: '', password: '' })).toHaveProperty('identifier');
    expect(validateLogin({ identifier: 'a@b.com', password: '123' })).toHaveProperty('password');
    expect(validateLogin({ identifier: 'a@b.com', password: '123456' })).toEqual({});
  });
});
