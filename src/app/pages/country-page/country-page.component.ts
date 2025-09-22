import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { HolidayInterface } from '../../interfaces/next-holiday.interface';

@Component({
  selector: 'app-country-page',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './country-page.component.html',
  styleUrl: './country-page.component.scss',
})
export class CountryPageComponent implements OnInit {
  code: string | null = null;
  holidays: HolidayInterface[] = [];
  years: number[] = [];
  selectedYear: number = new Date().getFullYear();
  constructor(
    private route: ActivatedRoute,
    public countryService: CountryService
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('countryCode');
    this.getHolidays(this.code!);
    this.generateYears();
  }

  getHolidays(code: string, year: number = this.selectedYear) {
    this.countryService.getHolidays(code, year).subscribe(
      (res: HolidayInterface[]) => {
        this.holidays = res;
        console.log(this.holidays);
      },
      (err) => {
        console.log(err);
      }
    );
  }

  generateYears() {
    for (let y = 2020; y <= 2030; y++) {
      this.years.push(y);
    }
  }
  selectYear(year: number) {
    this.selectedYear = year;
    this.getHolidays(this.code!, year);
  }
}
