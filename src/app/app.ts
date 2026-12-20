import { afterEveryRender, Component, computed, effect, Signal, signal, ViewChild, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Profile } from './profile/profile';
import { NewProfile } from './new-profile/new-profile';
import { User } from './user/user';
import { email } from '@angular/forms/signals';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Todolist } from './todolist/todolist';
import { CommonModule, NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { Header2 } from './header2/header2';
import { retry } from 'rxjs';
import { User2 } from './user2/user2';
import { UserComp } from './user-comp/user-comp';
import { UserChildComp } from './user-child-comp/user-child-comp';
import { CurrencyConverterPipe } from './pipes/currency-converter-pipe';
import { Lifecycle } from './lifecycle/lifecycle';
import { Productservice } from './services/productservice';
import { Userservice } from './services/userservice';
import { IUser } from './interfaces/IUser';

@Component({
  selector: 'app-root',
  // imports: [Login, Signup, Profile, NewProfile],
  imports:[User, NewProfile,FormsModule, ReactiveFormsModule, Todolist, NgIf, NgFor, NgSwitch, NgSwitchCase, CommonModule, RouterOutlet, RouterLink, Header2, User2, UserComp, UserChildComp, CurrencyConverterPipe, Lifecycle],
  templateUrl: './app.html',
  styleUrl: './app.css'
 // styles:["p{background-color:green; font-size:30px} button{font-size:20px}"] //style inside app.ts
})
export class App {
  // buttonClickEvent(){
  //   alert("Button Clicked Called");
  //   this.otherFunction();
  // }
  // otherFunction(){
  //   alert("Other function called from buttonClickEvent()");
  // }

  // sum(a:number,b:number){
  //   alert(`Sum of ${a} and ${b} is: `+(a+b));
  // }

  // count = 0;
  // handleCounter(val: string){
  //   if(val=='minus'){
  //     if(this.count!=0){
  //       this.count--;
  //     }
  //   }
  //   else if(val == 'plus')
  //   {
  //     this.count++;
  //   }
  //   else{
  //     this.count=0;
  //   }
  // }

  //Get and set userName
  // userName = "";

  // getUserName(event:Event){
  //   this.userName=(event.target as HTMLInputElement).value;
  // }

  // setUserName(){
  //   this.userName="David";
  // }

  // getUserNameWithTemplate(val:string){
  //   this.userName=val;
  //   console.log(val);
  // }

  //for switch case
  // color='blue';

  // handleColor(val:string){
  //   this.color=val;
  // }

  // changeColor(event:Event){
  //   this.color=(event.target as HTMLInputElement).value;
  // }

  //for '@for' loop
  // users=['Ashish','Jon','Arya','Sansa','Rob']

  // students=[
  //   {name:'Ashish',age:'24',email:'ash@test.com'},
  //   {name:'Jon',age:'24',email:'jon@test.com'},
  //   {name:'Arya',age:'24',email:'arya@test.com'},
  //   {name:'Sansa',age:'24',email:'sansa@test.com'},
  //   {name:'Rob',age:'24',email:'rob@test.com'}
  // ]

  // getName(name:string){
  //   console.log(name);
  // }

  /*********************
   Imp Events in Angular
  **********************/ 
  // handleEvent(event:Event){
  //   // console.log("function called",event);
  //   // console.log("function called",event.type);
  //   // console.log("function called",event.target);
  //   console.log("function called",event.type);
  //   console.log("event type: ",(event.target as HTMLInputElement).type);
  //   console.log("event value: ",(event.target as HTMLInputElement).value);
  // }

  /*********************
    Signals in Angular
  *********************/
//  data = 10;
//  count = signal(100);

//  constructor(){
//   effect(()=>{
//     // console.log(this.data);
//     console.log(this.count());
//   });
//  }

//  updateValue(value:string){
//   if(value=='inc'){
//     this.count.set(this.count()+1);
//   }
//   else{
//     this.count.set(this.count()-1);
//   }
    
//  }

//Types with Signal
//*****************
// data = signal<number | string>(90); --data can be either number or string
// data:WritableSignal<string | number> = signal(10); //if you want to store multiple types in a signal
// updateValue(){
//   this.data.set("Hii");
// }

// data:WritableSignal<number> = signal(10);
// updateValue(){
//   this.data.update(data => data+1);
// }

//----------------
//Computed Signal
//----------------
// count : Signal<number>=computed(()=>20)

// x=signal(40);
// y=signal(70);
// z=computed(()=>this.x()+this.y());

// updateValue(){
//   console.log(this.z());
//   this.x.set(90);
//   console.log(this.z());
// }

// updateXValue(){
//   this.x.set(1000);
//   console.log(this.z());
// }

//-----------------
//Effect in Angular
//-----------------

//Example 1
//---------
// count = signal(0);

// logEffect = effect(()=>{
//   console.log('Count Changed: ',this.count());
// })

// update(){
//   this.count.set(this.count()+1);
// }

//Example 2
//---------
// userName = signal('Shot Gun');
// displayHeading=signal(false);

// count=signal(0);
// constructor(){
//   effect(()=>{
//     if((this.count())%2==0){
//       this.displayHeading.set(true);
//       //if you want to display te heading only for a certain period of time..
//       setTimeout(()=>{
//         this.displayHeading.set(false)
//       },2000)
//     }
//     else{
//       this.displayHeading.set(false);
//     }
//   })
// }

//@for loop contextual variable example
// ----------------------------------------
  users=['Ashish','Sam','Peter','Bruce','Smith','John','Vinay','Bhaskar','Praveen']
  //users=[] -- its used to check and verify behaviour of @empty variable

  //Two way binding
  // -------------------
  name='Ashish';
  //achieving two-way binding using events, without ngModule
  changeName(event:Event){
    const val = (event.target as HTMLInputElement).value;
    this.name = val;
  }

  //Todo List in Angular
  // ----------------------

  //Dynamic styling in Angular
  //--------------------------
  // products=[
  //   {name: 'Laptop', price: 80000, available: true},
  //   {name: 'Mouse', price: 1000, available: false },
  //   {name: 'Keyboard', price: 3000, available: true }
  // ];

  // color='yellow';
  // fontSizeNormal='30px';
  // fontSizeBig='60px';

  // color2="brown"
  // zoom=true;

  // zoomToggle(){
  //   this.zoom=!this.zoom
  // }
  // size=30

//Directives in Angular
// --------------------
  show=false;

  toggle(){
    this.show=!this.show;
  }

  block=1;
  showHeading(){
    this.block >= 4 ? this.block=1 : this.block++;
  }

  login=true
  loginToggle(){
    this.login=!this.login;
  }

  // *ngFor
  students=["Ashish","Sumit","Bruce","Sam","Peter"];

  studentData=[
  {
    "name": "Ashish",
    "age": 23,
    "email": "ashish@example.com"
  },
  {
    "name": "Rahul",
    "age": 25,
    "email": "rahul@example.com"
  },
  {
    "name": "Priya",
    "age": 22,
    "email": "priya@example.com"
  },
  {
    "name": "John",
    "age": 28,
    "email": "john@example.com"
  },
  {
    "name": "Sneha",
    "age": 26,
    "email": "sneha@example.com"
  }
  ];

  //ngSwitch
colors = ['red','yellow', 'green', 'brown', 'pink'];
color = signal(this.colors[0]);
index = 0;

// ngOnInit() {
//   setInterval(() => {
//     this.index = (this.index + 1) % this.colors.length;
//     this.color.set(this.colors[this.index]);

//     // console.log(this.color());
//   }, 2000);
// }

//Reactive Formcontrol
// reactive_name = new FormControl();
// reactive_password = new FormControl();
// reactive_email = new FormControl();

// getValue(){
//   console.log(this.reactive_name.value);
//   console.log(this.reactive_password.value);
//   console.log(this.reactive_email.value);
// }

// setValue(){
//   this.reactive_name.setValue("Peter")
//   this.reactive_password.setValue("pass")
//   this.reactive_email.setValue("peter@gmail.com")
// }

// profileForm = new FormGroup({
//   name:new FormControl('Ashish'),
//   email:new FormControl('ashiexy@gmail.com'),
//   password:new FormControl('7899')
// })

// submitData(){
//   console.log(this.profileForm.value)
// }

// setValue(){
//   this.profileForm.setValue({
//     name:'Peter Parker',
//     password:'738929',
//     email:'petexy@gmail.com'
//   })

//

//Applying validation in Reactive Forms...
// profileForm = new FormGroup({
//   name:new FormControl('',[Validators.required]),
//   email:new FormControl('', [Validators.required, Validators.maxLength(34),Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
//   password:new FormControl('',[Validators.required, Validators.minLength(5)])
// })

// submitData(){
//   console.log(this.profileForm.value)
// }

// get name_1(){
//   return this.profileForm.get('name')
// }

// get email(){
//   return this.profileForm.get('email')
// }

// get password(){
//   return this.profileForm.get('password')
// }

  // userData:any=null;
  // addUser(val:any){
  //   console.log(val)
  //   this.userData=val
  // }

  // userName:string='Ashish'

  // changeUser(val:string){
  //   this.userName=val;
  // }

  // newUsers=['Anil','Bruce','Peter','John','Tony']

  // userss:string[] | undefined;
  // handleUser(users:string[]){
  //   console.log(users);
  //   this.userss=users;
  // }

  //pipes in angular
  // code:string="This is a pipe example"
  // today = new Date();
  // amount = 10;

  //Lifecycle hooks in Angular
  // @ViewChild('user') Lifecycle:any

  countter=0;

  // constructor(){
  //   afterEveryRender(()=>{
  //     console.log("afterEveryRender", this.Lifecycle.counter)
  //   })
  // }

  updateCounter(){
    this.countter++;
  }

  //Services in Angular

  // productData: {
  //   name: string;
  //   category: string;
  //   price: number;
  // }[] | undefined

  // constructor(private prodService:Productservice){}
  // getData(){
  //   console.log(this.prodService.getProductData());
  //   this.productData = this.prodService.getProductData();
  // }

  // productData:any
  // constructor(private prodService:Productservice){}
  
  // ngOnInit(){
  //   this.prodService.productList().subscribe((data:any)=>{
  //     this.productData=data.products;
  //   })
  // }

    myUsers:IUser[]=[];
    constructor(private userService:Userservice){}
    ngOnInit(){
      this.userService.getUsers().subscribe((data:IUser[])=>{
        console.log(data);
        this.myUsers=data;
      })
      }
    }


