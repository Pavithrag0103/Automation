import type { CheckoutDetails } from '../pages/CheckoutPage';

export interface CheckoutDataset {
  label: string;
  details: CheckoutDetails;
}

export const validCheckoutData: CheckoutDataset = {
  label: 'valid address',
  details: {
    firstName: 'Pavithra',
    lastName:  'Govind',
    zipCode:   '654254',
  },
};

export const invalidCheckoutData: CheckoutDataset[] = [
  {
    label: 'missing first name',
    details: { firstName: '', lastName: 'Smith', zipCode: '12345' },
  },
  {
    label: 'missing zip code',
    details: { firstName: 'Jane', lastName: 'Smith', zipCode: '' },
  },
];
