import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(
    description: string | null | undefined,
    limit: number = 120
  ): string {

    if (!description) {
      return 'No description available';
    }

    const plainText = description.replace(/<[^>]*>/g, '');

    if (plainText.length <= limit) {
      return plainText;
    }

    return plainText.substring(0, limit) + '...';
  }
}
