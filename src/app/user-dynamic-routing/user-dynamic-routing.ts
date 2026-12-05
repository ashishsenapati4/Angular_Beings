import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-dynamic-routing',
  imports: [],
  templateUrl: './user-dynamic-routing.html',
  styleUrl: './user-dynamic-routing.css',
})
export class UserDynamicRouting {
  name:string|null=""
  id:string|null=""

  constructor(private route:ActivatedRoute){
    
  }
  ngOnInit(){
    this.route.params.subscribe((params)=>{
      this.name=params['name']
      this.id=params['id']
    })
  }
}
