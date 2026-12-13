import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-user-child-comp',
  imports: [],
  templateUrl: './user-child-comp.html',
  styleUrl: './user-child-comp.css',
})
export class UserChildComp {
  @Output() getUsers = new EventEmitter();
  users=["Ashish","Peter","Tony","Steve","Thor"]

  //Commented so that we can pass data on button click.
  // ngOnInit(){
  //   this.getUsers.emit(this.users)
  // }

  //call this function on click of 2nd button click
  passData(){
    this.getUsers.emit(this.users);
  }
}
