import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-profile2',
  imports: [],
  templateUrl: './profile2.html',
  styleUrl: './profile2.css',
})
export class Profile2 {
  newUser:string|null=''
  constructor(private route:ActivatedRoute){}
  ngOnInit(){

    // Data passed using RouterLink
    // this.newUser=this.route.snapshot.paramMap.get('name')

    //Data passed on button click
    // this.route.queryParams.subscribe(params =>{
    //   this.newUser=params['name']
    //   console.log(params['name'])
    // }
    //)

    //Data passed with Router in app.ts
    this.route.data.subscribe(params =>{
      this.newUser=params['name']
    })
  }

  
}
