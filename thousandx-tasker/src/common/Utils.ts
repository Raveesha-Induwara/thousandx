import {FormInstance} from 'rc-field-form';

export const setValidationErrors = (
  form: FormInstance,
  error: any,
): boolean => {
  if (error.name === 'AxiosError') {
    if (error?.response?.data) {
      const err = Object.entries(
        (error?.response.data as any).validationErrors,
      ).map(e => ({
        name: e[0].split('.'),
        errors: [e[1]] as string[],
      }));
      form.setFields(err);
      return true;
    }
  }
  return false;
};
