import React from 'react';
import { useAppSelector } from '@/ecom/store/hooks';
import { CheckboxField, DropDown, TextField } from '@/ui/form';
import { EMAIL_REGEX, PINCODE_REGEX } from '@/ecom/utils';

type UseAddressFormFieldsOptions = {
  // A guest has no account to take the email from: the form asks for it, as its first field
  includeEmail?: boolean;
};

const useAddressFormFields = ({ includeEmail = false }: UseAddressFormFieldsOptions = {}) => {
  const isLoggedIn = useAppSelector((state) => state.auth.isUserLoggedIn);
  const stateOptions = useAppSelector((state) => state.address.stateOptions);

  const fields = React.useMemo(() => {
    const createField = (
      name: string,
      label: string | React.ReactNode,
      placeholder: string,
      rules?: { required: string, pattern?: {} } | undefined,
      renderer = TextField,
    ) => (
      {
        name, label, placeholder, renderer, rules,
      }
    );

    const base = [
      ...(includeEmail ? [{
        ...createField('email', 'Email Address', 'Email Address', {
          required: 'Enter your email address.',
          pattern: { value: EMAIL_REGEX, message: 'Enter a valid email address.' },
        }),
        type: 'email',
      }] : []),
      createField('firstName', 'First Name', 'First Name', { required: 'First Name is required.' }),
      createField('lastName', 'Last Name', 'Last Name', { required: 'Last Name is required.' }),
      createField('phone', 'Phone Number (optional)', 'Phone Number'),
      createField('addressLine1', 'Address', 'Address', { required: 'Enter your address.' }),
      createField('zip', 'Pincode', 'Pincode', {
        required: 'Enter your Pin code.',
        pattern: { value: PINCODE_REGEX, message: 'Enter a 6 digit Pin code.' },
      }),
      {
        name: 'state',
        label: 'State',
        placeholder: 'Select State',
        renderer: DropDown,
        rules: { required: 'Select your state.' },
        options: stateOptions.map((option) => ({
          label: option.name,
          value: option.code,
        })),
        colSpan: isLoggedIn ? 1 : 2,
      },
      {
        name: 'city',
        label: 'City',
        placeholder: 'city',
        renderer: TextField,
        rules: { required: 'Select your city.' },
        colSpan: isLoggedIn ? 1 : 2,
      },
      {
        name: 'isDefaultBilling', label: 'Mark as Default Address', renderer: CheckboxField, colSpan: 2,
      },
    ].map((field: any) => ({
      ...field, colSpan: field.colSpan || 2,
    }));

    return isLoggedIn ? base : base.filter((f) => f.name !== 'isDefaultBilling');
  }, [stateOptions, isLoggedIn, includeEmail]);

  return fields;
};

export default useAddressFormFields;
