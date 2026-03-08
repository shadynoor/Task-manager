import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Statistic } from '../../../core/models/models';

@Component({
  selector: 'app-progress-section',
  imports: [],
  templateUrl: './progress-section.html',
  styleUrl: './progress-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressSection {
  /**
   * Statistics array to visualize overall progress.
   */
  statistics = input<Statistic[]>();

  constructor() {
    setTimeout(() => {
      console.log(this.statistics());
    }, 3000);
  }
}
