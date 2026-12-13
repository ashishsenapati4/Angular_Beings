import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter',
  standalone: true
})
export class CurrencyConverterPipe implements PipeTransform {
  transform(value: number, ...args: number[]): number {
    if(args.length>0){
      const [data] =args;
      return value*data
    }else{
      return value*92.4
    }
    // return value*92.4;
  }
}
