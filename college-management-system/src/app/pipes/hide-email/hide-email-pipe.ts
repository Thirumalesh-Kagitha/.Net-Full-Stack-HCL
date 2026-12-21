import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideEmail',
})
export class HideEmailPipe implements PipeTransform {
  transform(value: string): string {
    let arr=value.split('@');
    console.log(arr)
    let str=arr[0];
    str=str.substring(0,1).concat('*'.repeat(str.length-1));
    arr[0]=str;
    str=arr.join('@');
    return str;
  }
}
