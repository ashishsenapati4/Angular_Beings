import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  // styleUrl: './user.css',
  styleUrls:['./button.css','./user.css']
})
export class User {
  display = true;
  showOneDiv = false;

  hideDiv(){
    this.display=false;
  }
  showDiv(){
    this.display=true;
  }
  toggle(){
    this.display=!this.display;
  }
  
  toggleDiv(){
    this.showOneDiv=!this.showOneDiv;
  }
  
}
