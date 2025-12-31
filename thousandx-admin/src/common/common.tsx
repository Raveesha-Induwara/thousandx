import { Dispatch, SetStateAction, useState } from 'react';
import { useDebounce } from '@uidotdev/usehooks';

export const useDebouncedState = <T = any,>(
  delay: number,
  defaultValue?: T
): [T, Dispatch<SetStateAction<T>>, T] => {
  const [val, setVal] = useState<T>(defaultValue as any);
  const debouncedVal = useDebounce(val, delay);
  return [val, setVal, debouncedVal];
};

export const setValidationErrors = (form: any, error: any): boolean => {
  if (error.name === 'AxiosError') {
    if (error?.response?.data) {
      const err = Object.entries(
        (error?.response.data as any).validationErrors
      ).map((e) => ({
        name: e[0].split('.'),
        errors: [e[1]] as string[],
      }));
      form.setFields(err);
      return true;
    }
  }
  return false;
};
