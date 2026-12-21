import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideno',
})
export class HidenoPipe implements PipeTransform {
  transform(value: number): string {
    let strValue = value.toString();
    strValue=strValue.substring(6,10)

    return "*".repeat(6).concat(strValue);
  }
}
