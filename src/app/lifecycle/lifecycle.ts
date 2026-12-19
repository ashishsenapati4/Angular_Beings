import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css',
})
export class Lifecycle {

  @Input() counter=0

  constructor(){
    console.log("constructor executed");
  }
  ngOnInit(){
    console.log("ngOnInit");
  }
  ngOnDestroy(){
    console.log("ngOnDestroy");
    alert("This component will be hidden.")
  }
  ngOnChanges(){
    console.log("ngOnChanges");
  }
}
