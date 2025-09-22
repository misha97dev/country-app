import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CountrySimpleInterface } from '../interfaces/country-simple.interface';
import { HttpClient } from '@angular/common/http';
import { HolidayInterface } from '../interfaces/next-holiday.interface';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CountryService {
  apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  public getAllCountries(): Observable<CountrySimpleInterface[]> {
    console.log(this.apiUrl);
    return this.http.get<CountrySimpleInterface[]>(`${this.apiUrl}AvailableCountries`);
  }

  public getNextHoliday(countryCode: string): Observable<HolidayInterface[]> {
    return this.http.get<HolidayInterface[]>(`${this.apiUrl}NextPublicHolidays/${countryCode}`);
  }

  public getHolidays(countryCode: string, year: number): Observable<HolidayInterface[]> {
    return this.http.get<HolidayInterface[]>(`${this.apiUrl}PublicHolidays/${year}/${countryCode}`);
  }
}
