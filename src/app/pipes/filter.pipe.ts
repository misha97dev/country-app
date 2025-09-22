import { Pipe, PipeTransform } from '@angular/core';
import { CountrySimpleInterface } from '../interfaces/country-simple.interface';

@Pipe({ name: 'filter', standalone: true })
export class FilterPipe implements PipeTransform {
  transform(value: CountrySimpleInterface[], filterBy: string): CountrySimpleInterface[] {
    if (!value) return [];
    if (!filterBy) return value;

    const lowerFilter = filterBy.toLocaleLowerCase();

    return value.filter((item) => item.name.toLocaleLowerCase().includes(lowerFilter));
  }
}
