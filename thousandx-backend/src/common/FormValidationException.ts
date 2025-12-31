import { BadRequestException } from '@nestjs/common';

export type FormValidationErrors = Record<string, string[] | string>;
export class FormValidationException extends BadRequestException {
  constructor(errors: FormValidationErrors) {
    super({
      validationErrors: Object.fromEntries(
        Object.entries(errors).map((e) => [
          e[0],
          Array.isArray(e[1]) ? e[1] : [e[1]],
        ]),
      ),
    });
  }
}
