import { Component, OnInit } from '@angular/core';
import { CountryService } from '../../services/country.service';
import { CountrySimpleInterface } from '../../interfaces/country-simple.interface';
import { HolidayInterface } from '../../interfaces/next-holiday.interface';
import { HolidayItemComponent } from '../../components/holiday-item/holiday-item.component';
import { FilterPipe } from '../../pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HolidayItemComponent, FilterPipe, FormsModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  constructor(public countryService: CountryService) {}
  countries: CountrySimpleInterface[] = [];
  randomHolidays: HolidayInterface[] = [];
  filterValue: string = '';

  ngOnInit(): void {
    this.getCountries();
  }

  getCountries() {
    this.countryService.getAllCountries().subscribe(
      (res: CountrySimpleInterface[]) => {
        this.countries = res;
        this.getRandomHolidays(res);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  getRandomHolidays(arr: CountrySimpleInterface[]) {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    const randomCountries = shuffled.slice(0, 3);
    randomCountries.forEach((country) => {
      this.countryService.getNextHoliday(country.countryCode).subscribe(
        (res: HolidayInterface[]) => {
          this.randomHolidays.push({ ...res[0], countryName: country.name });
        },
        (err) => {
          console.log(err);
        }
      );
    });
  }
}
