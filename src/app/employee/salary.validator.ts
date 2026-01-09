import { AbstractControl } from '@angular/forms';

export function salaryValidator(control: AbstractControl) {
  return control.value >= 10000 ? null : { salaryInvalid: true };
}
