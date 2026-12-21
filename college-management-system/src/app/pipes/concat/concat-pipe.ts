import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'concat',
})
export class ConcatPipe implements PipeTransform {
  transform(value: string, ...args: string[]): string {
    return value.concat(...args);
  }
}
