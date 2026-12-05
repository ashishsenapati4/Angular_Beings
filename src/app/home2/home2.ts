import { Component } from '@angular/core';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home2',
  imports: [RouterLink],
  templateUrl: './home2.html',
  styleUrl: './home2.css',
})
export class Home2 {

  constructor(private route:Router){}
  // goToProfile(){
  //   this.route.navigate(['profile2'], {
  //     queryParams:{name:'Ashish Senapati'}
  //   });
  // }

  users=[
    {
      id:'1',
      name:'Ashish',
      age:'25'
    },
    {
    id: '2',
    name: 'Rahul',
    age: '24'
  },
  {
    id: '3',
    name: 'Priya',
    age: '26'
  },
  {
    id: '4',
    name: 'Amit',
    age: '23'
  },
  {
    id: '5',
    name: 'Sneha',
    age: '27'
  },
  {
    id: '6',
    name: 'Vikram',
    age: '25'
  }
  ]
}
