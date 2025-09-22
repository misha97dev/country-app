import { Component, Input } from '@angular/core';
import { HolidayInterface } from '../../interfaces/next-holiday.interface';

@Component({
  selector: 'app-holiday-item',
  standalone: true,
  imports: [],
  templateUrl: './holiday-item.component.html',
  styleUrl: './holiday-item.component.scss',
})
export class HolidayItemComponent {
  @Input() holiday!: HolidayInterface;
}
