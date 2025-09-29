//! 03/07/2024

// let obj={}
// console.log(obj);//? {}

// let obj={
//     name1:"value1",
//     name2:"value2"
// }
// console.log(obj);//? {name1: 'value1', name2: 'value2'}

// //todo: Example 1
// let car={
//     carName:"BMW",
//     carColor:"black",
//     carPrice:"40L",
//     carModel:2020,
//     automatic:true
// }
// console.log(car);//? {carName: 'BMW', carColor: 'black', carPrice: '40L', carModel: 2020, automatic: true}
// console.log(typeof car);//? object

//!Accessing the properties of object
//todo: dot operator
// let cColor=car.carColor
// console.log("car color= "+ cColor);//car color= black

// //todo: subscript operator
// let cName=car["carName"]
// console.log(cName);//BMW

//!Modifications(add,update,delete)

// //todo: update the object property value
// //? syntax : objectName.propertyName="new value"
// car.carColor="blue"
// console.log(car.carColor);
// console.log(car);

//todo:adding extra the object property value
//? syntax: objectName.newPropertyName="new value"
// car.regNo="KA 50 AB 1234"
// console.log(car);

//todo: delete the property from the object
//? syntax: delete(keyword) objectName.PropertyName
// delete car.carPrice
// console.log(car);


//!  04/07/2024
//! new keyword
// //? without new output was  number string boolean object object
// let n=new Number()
// console.log(typeof n);//object
// let s=new String()
// console.log(typeof s);//object
// let b=Boolean()
// console.log(typeof b);//object
// let a=new Array()
// console.log(typeof a);//object
// let o=new Object() // we have used inbuilt method Object() so we use new keyword to covert it to object
// console.log(typeof o);//object

//? examples 
let car=new Object()
console.log(car);//{}

car.carName="KIA"
console.log(car);

car.carColor="black"
car.carPrice="1crore"
car.carColor="blue"
console.log(car);

delete car.carName
console.log(car.carName);//?undefined
console.log(car);



//! constructor function
//Person is explicit method by using this keyword we are making as inbuilt method

//  function Person(){
//     this.fname="Dinga"
// }
// let p1=new Person()
// console.log(typeof p1);//? object

// console.log(p1);//?  {fname: 'Dinga'}

//? example

// function Person(){
//     this.fname="Dinga"
// }
// let p1=new Person()
// console.log(p1);//Dinga

// let p2=new Person()
// console.log(p2);//Dinga

// //? // we are initializing this.fname=fnm so  no need of ,(comma)
//  function Person(fnm,lnm){
//    this.fname=fnm
//     this.lname=lnm
//  }
//  let p1=new Person("dinga","raja")
//  console.log(p1);//?  {fname: 'dinga', lname: 'raja'}


//  let p2=new Person('dingi',"rani")
//  console.log(p2);//? {fname: 'dingi', lname: 'rani'}

//  console.log(p1.fname);//? dinga

//  console.log("my name is "+ `${p1.fname} ${p1.lname}`);//? my name is dinga raja


//! Explicit Method
// function Num(value=0) {
//     this.num=value
// }
// let n1=new Num()
// console.log(n1);//? {num: 0}

// let n2=new Num(120)
// console.log(n2);//? {num: 120}

//! implicit Method

// let n3=new Number(120)
// console.log(n3);//120

// function Num(params) {
    
// }

//? for extra knowledge
// function Num(value=0) {
//     this.number=value
//     return value  
// }

// let n1= new Num(100)
// console.log(n1);//100

// let n2=Number(120)  //? using  inbuilt method
// console.log(n2);//120

// let n3=new Num(120)
// console.log(n3);//120

//? for  extrs knowledge
// let s1=String('hai')
// console.log(s1);//hai

// function Str(value='') {
//  this.msz=value
//  return value   
// }
// let s2=Str('hello')
// console.log(s2);//hello



//? extra knowlege
// let person={
//     fname:"dinga",
//     lname:"raja",
//     dob:1947,
//     fullName:function () {
//         let username=`my name  is ${person.fname} ${person.lname}`
//         console.log(username);
        
//     }
// }
// console.log(person);
// person.fullName()// my name is dinga raja


//?  extra knowledge
// let doc={
//     write:function (text) {
//         console.log(text);
        
//     }
// }
// doc.write("hello")
// document.write("hellohello")

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!---------------------------------------------------------
//! 05/07/2024

// let person={
//     fname:"dinga",
//     lname:"raja",
//     place:"goa",
//     dob:1990,
//     calculateAge:function () {
//         let age=2024-this.dob
//         console.log(`${this.fname}  age is ${age}`);  
//     }
// }
// console.log(`${person.fname} is from ${person.place}`);//dinga is from goa
// person.calculateAge()//dinga age is 34

//todo: example

//? in this case for  parameter we should pass directly that is dob for this example
//? not this.dob(it is for properties)
//? if we want to make restriction for entering  the parameter type as String or Number or any we use fnm=String(),dob=Number()


// let person={
//     calculateAge:function(fnm=String(),dob=Number()) {
//         let age=2024-dob
//         console.log(`${fnm} age is ${age}`); 
//     }
// }
// person.calculateAge("dinga",1990)//dinga age is 34
// person.calculateAge("manga" ,2008)//manga age is 16

// //? for dynamic 
// let person={
//     calculateAge:function(fnm=String(),dob=Number()) {
//         let dateObj=new Date()
//         let age=dateObj.getFullYear()-dob
//         console.log(`${fnm} age is ${age}`); 
//     }
// }
// person.calculateAge("dinga",1990)//dinga age is 34
// person.calculateAge("manga" ,2008)//manga age is 16

