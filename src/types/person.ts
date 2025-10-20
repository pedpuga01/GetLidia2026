export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  secondLastName: string;
  documentId: string;
  email: string;
  birthDate: string;
  address: {
    street: string;
    number: string;
    unit?: string;
    commune: string;
    region: number;
  };
};