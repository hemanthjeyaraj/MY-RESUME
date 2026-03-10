import { Component } from '@angular/core';

import { Header } from './header/header';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Experience } from './experience/experience';
import { Development } from './development/development';

@Component({
selector: 'app-root',
standalone: true,
imports: [
Header,
About,
Skills,
Projects,
Contact,
Experience,
Development
],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App {}
