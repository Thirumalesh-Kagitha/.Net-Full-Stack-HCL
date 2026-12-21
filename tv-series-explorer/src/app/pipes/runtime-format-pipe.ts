import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {

  transform(runtime: number | null | undefined): string {

    if (runtime == null) {
      return 'Not Available';
    }

    if (runtime < 60) {
      return `${runtime} mins`;
    }

    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    let result = `${hours} hr`;

    if (hours > 1) {
      result = `${hours} hrs`;
    }

    if (minutes > 0) {
      result += ` ${minutes} mins`;
    }

    return result;
  }
}
