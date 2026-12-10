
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
      url: 'https://www.worldbank.org/en/projects-operations/products-and-services/grievance-redress-service#file',
    },
    {
      label: 'World Bank Inspection Panel',
      url: 'https://www.worldbank.org/en/about/unit/integrity-vice-presidency?fbclid=IwAR2e1xTR0lkT3JmpF5ksJtI2pOkElQJaPNcX93t4evyvHlSsgpCFHEQ_e28',
    },
  ];

  readonly socialLinks = [
    { label: 'Facebook', url: 'https://www.facebook.com/BFAR.Philippines/' },
    { label: 'YouTube', url: 'https://www.youtube.com/BFARPH/' },
    { label: 'Instagram', url: 'https://www.instagram.com/bfarph/' },
  ];
}
