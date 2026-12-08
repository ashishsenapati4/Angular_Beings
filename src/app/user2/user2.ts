import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user2',
  imports: [],
  templateUrl: './user2.html',
  styleUrl: './user2.css',
})
export class User2 {
  @Input() user:string=''
  @Input() city:string=''
}
