import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Productservice {
  // constructor(){
  //   console.log("service called");
  // }

  // getProductData(){
  //   return [
  //     {name:'IPhone', category:'smartphone', price:78000},
  //     {name:'Samsung S26', category:'smartphone', price:68000},
  //     {name:'Lenovo Legion', category:'laptop', price:178000},
  //   ]
  // }

  constructor(private httpClient:HttpClient){}
  productList(){
    const url="https://dummyjson.com/products";
    return this.httpClient.get(url);
  }

}
