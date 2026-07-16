import { Component } from '@angular/core';

// Angular wiki single-page app (build variant 2)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Wiki</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-wiki-key-123';
  field = 'tags';
}
