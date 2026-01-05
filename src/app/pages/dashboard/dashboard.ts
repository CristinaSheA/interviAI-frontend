import { Component } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { RouterModule } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  imports: [ChartModule, RouterModule, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  public data = {
    labels: ['Éxito', 'Fallo'],
    datasets: [
      {
        data: [40, 60],
        backgroundColor: [
          '#66BB6A',
          '#EF5350'
        ],
        hoverBackgroundColor: [
          '#81C784',
          '#E57373'
        ]
      }
    ]
  };
  public options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#495057',
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        enabled: true
      }
    }
  };

}
