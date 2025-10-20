import { Person } from '@/types/person';

export function validateRut(rut: string): boolean {
  if (!/^[0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[0-9kK]{1}$/.test(rut)) {
    return false;
  }
  return true;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePerson(person: Partial<Person>): ValidationResult {
  const errors: string[] = [];

  if (!person.firstName?.trim()) {
    errors.push('El nombre es requerido');
  }

  if (!person.lastName?.trim()) {
    errors.push('El apellido paterno es requerido');
  }

  if (!person.documentId?.trim()) {
    errors.push('El RUT/Pasaporte es requerido');
  } else if (!validateRut(person.documentId)) {
    errors.push('El formato del RUT no es válido');
  }

  if (!person.email?.trim()) {
    errors.push('El email es requerido');
  } else if (!validateEmail(person.email)) {
    errors.push('El formato del email no es válido');
  }

  if (!person.birthDate) {
    errors.push('La fecha de nacimiento es requerida');
  }

  // Validar dirección
  if (person.address) {
    if (!person.address.street?.trim()) {
      errors.push('La calle es requerida');
    }
    if (!person.address.number?.trim()) {
      errors.push('El número es requerido');
    }
    if (!person.address.commune?.trim()) {
      errors.push('La comuna es requerida');
    }
    if (!person.address.region) {
      errors.push('La región es requerida');
    }
  } else {
    errors.push('La dirección es requerida');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};