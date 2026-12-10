
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
})
export class Footer {
  readonly grievanceLinks = [
    {
      label: 'World Bank Grievance Redress Service',
      url: 'https://www.worldbank.org/en/projects-operations/products-and-services/grievance-redress-service',
    },
    {
      label: 'World Bank Inspection Panel',
      url: 'https://www.inspectionpanel.org/',
    },
  ];

  readonly socialLinks = [
    { label: 'Facebook', url: 'https://www.facebook.com/BFAR.Philippines/' },
    { label: 'YouTube', url: 'https://www.youtube.com/BFARPH/' },
    { label: 'Instagram', url: 'https://www.instagram.com/bfarph/' },
  ];
}
