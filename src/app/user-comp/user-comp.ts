import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-comp',
  imports: [],
  templateUrl: './user-comp.html',
  styleUrl: './user-comp.css',
})
export class UserComp {
  @Input() user:string=''
}
