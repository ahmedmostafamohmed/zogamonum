import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dotBreak'
})
export class DotBreakPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return ' ';
    return value.split('.')
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.length > 0)
    .map(sentence => ` 👮 ${sentence}.`)
    .join('<br> <br>');
  }

}
