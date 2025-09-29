//! 06/07/2024

// let arr=[10,'hai',true,undefined,null,()=>{},{},[]]
// console.log(typeof arr); //? object
// console.log(arr);//? [10,'hai',true,undefined,null,()=>{},{},[]]
// console.log("array length= " + arr.length);//? 8

//! Modification
// let arr=[10,20,30,40,50]
// console.log(arr);//? [10,20,30,40,50]

// //todo: updating
// console.log(arr[1])//? 20
// arr[1]='updated'
// console.log(arr[1]);//? updated

// //todo: adding array element
// arr[6]='added'
// console.log(arr);//? [10,'updated',30,40,50,empty,'added']
// console.log(arr[5]);//? undefined

 // //todo: deleting array element
// let dlt=delete arr[3]
// console.log(arr);//? [10, 'updated', 30, empty, 50, empty, 'added']
// console.log(dlt);//? true


//?example

// let arr=[10,'hai',true,100,false,'bye']
// //todo: wap to display all the array elements and index position from the array list
// for(let i=0;i<arr.length;i++){
//    console.log(`arr[${i}]=  ${arr[i]}`);
// }

//todo:  create heterogenous array with 6 elements  and WAP to display only numbers from array list
// let arr1=[10,'hai',true,100,false,'bye']
// for(let i=0;i<arr1.length;i++){
//     if(typeof(arr1[i])==='number'){
//         console.log(`arr1[${i}]=  ${arr1[i]}`);
//     }
// }

// //todo : for string
// let arr=[10,'hai',true,100,false,'bye']
// for(let i=0;i<arr.length;i++){
//     if(typeof(arr[i])==='string'){
//         console.log(`arr[${i}]= ${arr[i]}`);
//     }
// }


//todo: WAP to print only even numbers from the array list

// let arr=[10,15,20,25,30,35,40,45,50]
// console.log(arr);
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2===0){
//         console.log(`arr[${i}]= ${arr[i]}`);
//     }
// }


//!Method----------------------------------------------------------------------------
// let arr=[10,20,30,40,50]
// console.log(arr);//[10, 20, 30, 40, 50]

//todo: Adding the array elements
//? push:adding array elements at the last and it is effecting to array length
// arr.push('hai',true)
// console.log(arr);// [10, 20, 30, 40, 50, 'hai', true]

// //? unshift : adding array elements at the first and it is effecting to array length
// arr.unshift(false,'bye')
// console.log(arr);//[false, 'bye', 10, 20, 30, 40, 50, 'hai', true]



//todo: deleting the array elements from the array list
//?pop : it is used to delete the array elements from the last in array list
// let x=arr.pop()
// let y=arr.pop()
// console.log(arr);// [false, 'bye', 10, 20, 30, 40, 50]
// console.log(x,y);//true 'hai'

//?shift : it is used to delete the array elements from the first in array list

// let arr=[10,20,30,40,50]
// console.log(arr);//[10, 20, 30, 40, 50]

// let x=arr.shift()
// let y=arr.shift()
// console.log(arr);
// console.log(x,y);//10 20


//!---------------------------------------------------------------------------------------------


// //? splice

// let arr=[10,20,30,40,50]
//  console.log(arr);

// //todo:deleting array elements from the array list
// let deletedElem=arr.splice(2,2)
// console.log(arr);//? [10, 20, 50]
// console.log("deleted elements= "+ deletedElem); //? deleted elements= 30,40

// //todo: adding array elements
// //? arr.splice(1,0,'newelement1')
// arr.splice(1,0,'newelement1','newelement2')// at position 1, 0 element to delete, add new element,add new element
// console.log(arr);//[10, 'newelement1', 'newelement2', 20, 50]

// //todo: both opeartions(adding and deleting)
// let x=arr.splice(2,1,true,false)
// console.log(arr);//?   [10, 'newelement1', true, false, 20, 50]
// console.log(x);//? ['newelement2']


//!---SUNDAY------------SUNDAY-------SUNDAY-------SUNDAY-----SUNDAY-----------SUNDAY---------------SUNDAY---------
//!07/07/2024

//todo: Higher order functions are map() ,filter(), reduce(),sort()
//todo: some more are reverse() includes() indexOf() lastindexof() flat()

// let arr=[10,20,30,40,50]
// console.log(arr);//[10,20,30,40,50]

// for(let i=0;i<arr.length;i++){  
//  console.log(arr[i]);//[10, 20, 30, 40, 50]
//     console.log(i);//[0, 1, 2, 3, 4]

// }

//! map method----------------------------------------------------------------------------------------------
// console.warn('--------------map method--------------------');

// arr.map((elem,index)=>{
//     console.log(elem);//[10, 20, 30, 40, 50]
//    console.log(index);//[0, 1, 2, 3, 4]
// })



// //? examples
// let arr=[10,20,30,40,50]
// console.log(arr);// [10, 20, 30, 40, 50]

// console.warn('-------------------------for loop------------------------');
// let temp=[]
// for(let i=0;i<arr.length;i++){
//     temp.push(arr[i]+5) 

// }
// console.log(temp);//[15, 25, 35, 45, 55]

// console.warn('---------------------map method---------------------------');

// let res=arr.map((elem)=>{
// return(elem+5);
// })
// console.log(res);//[15, 25, 35, 45, 55]

// //todo: multiplication table
// let num=5
// let arr=[1,2,3,4,5,6,7,8,9,10]

// //? example 1
// arr.map((elem)=>{
//     let res=elem*num
//     console.log(`${num} * ${elem} = ${res}`);
// })

// //?  example 2
// arr.map((elem,i)=>{
//     let res=num*(i+1)
//    console.log( `${num} * ${i+1} = ${res}`);
// })


//todo: example program :print square numbers

// let arr=[1,2,3,4,5,6,7,8,9,10]
// console.log(arr);

 // let res=arr.map((elem)=>{
//    return(elem*elem)
// })
 // console.log(res);

// //? special behaviour short cut
// console.log(arr.map(elem=>(elem*elem)));


//! filter method-----------------------------------------------------------------------------------------------------------
//todo: print only even numbers using this arraylist
// let arr=[10,15,20,25,30,35,40,45,50]

// let res=arr.map((elem)=>{
//     return elem%2==0
// })
// console.log(res);//) [true, false, true, false, true, false, true, false, true]

// //? to filter the array element based on the condition given in return statement
// let res=arr.filter((elem)=>{
//     return elem%2==0
// })
// console.log(res);//[10, 20, 30, 40, 50]
 

//todo: example : print only numbers from the array
// let arr=[10,'hai',true,false,250,{},undefined,null,100]

// let res=arr.filter((elem)=>{
//     return  typeof(elem)==='number'
// })
// console.log(res);// [10, 250, 100]

//! 08/07/2024
//!-----------reduce method-------------------------------

// let arr=[1,2,3,4,5]
// console.log(arr);//? [1, 2, 3, 4, 5]

// let add=arr.reduce((prvVal,curVal)=>{
//     console.log(`prvVal = ${prvVal},curVal = ${curVal}`);//prvVal = 1,curVal = 2
//     //prvVal = 3,curVal = 3 //prvVal = 6,curVal = 4 //prvVal = 10,curVal = 5
//     return prvVal+curVal;
// })
// console.log(add);//? 15

// //? example for multiplication
// let multi=arr.reduce((x,y)=>{
//     console.log(`x = ${x}, y = ${y}`);
//     return x*y;
// })
// console.log(multi);//? 120

// //? using special behaviour  for the above example
// console.log(arr.reduce((x,y)=>x*y));//120

// let arr1=[10,20,true,5000,'bye',null+1,200,false]
// console.log(arr1.reduce((x,y)=>x+y));//?5031bye1200false
// console.log(arr1.reduce((x,y)=>x*y));//?NAN

//!--------------------sort method------------------------------------------------------------
//  let arr=[8,3,0,9,4,6,2,1,5,7]
// console.log(arr);

// let res=arr.sort()
//     console.log(res);// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// //?example
 // let arr=[88,3,604,8,270,86,52,2,40,13,12]
// let res1=arr.sort((a,b)=>{
//     return b-a  //? b-a used to get descending order and a-b  for ascending order
// })
// console.log(res1);//[604, 270, 88, 86, 52, 40, 13, 12, 8, 3, 2]


// //!--------------------reverse method----------------------------------------------------------
// let arr=[8,3,0,9,4,6,2,1,5,7]
// console.log(arr);//?original arary
// console.log(arr.reverse);//?reverse array
// console.log(arr.sort);//? sorted array in ascending
// console.log(arr.sort().reverse());//?reverse sorted array to get in descending order

//!---------includes(),indexOf(),lastIndexOf()
// let arr=['red','blue','pink','black','yellow','orange','gray','greeen','blue','black']
// console.log(arr);//?original array
 
// let res1=arr.includes('yellow')
// console.log(res1);//?true
// console.log(arr.includes('crimson'));//? false

// console.log((arr.indexOf('yellow')));//? 4
// console.log(arr.indexOf('blue'));//? 1
// console.log(arr.lastIndexOf('blue'));//? 8

// console.log(arr.indexOf('crimson'));//? -1
// console.log(arr.lastIndexOf('crimson'));//? -1


//!---------------join()-------------------
//? interview question  how to convert array to string(using join method)
// let arr=['my','name','is','khan']
// console.log(arr); //? original array
// console.log(arr.join());//? my,name,is,khan
// console.log(arr.join(' '));//? my name is khan

//!-----------------split()-------------------(string to array)
// let str="hello welcome to web class"
// console.log(str);//? hello welcome to web class
// console.log(str.split());//? ['hello welcome to web class'] convert string to array
// console.log(str.split(' '));//? ['hello', 'welcome', 'to', 'web', 'class'] splitting the words
// console.log(str.split(''));//?  ['h', 'e', 'l', 'l', 'o', ' ', 'w', 'e', 'l', 'c', 'o', 'm', 'e', ' ', 't', 'o', ' ', 'w', 'e', 'b', ' ', 'c', 'l', 'a', 's', 's'] splitting the characters

    
// let para='Lorem ipsum dolor sit amet consectetur, adipisicing elit. Unde esse nostrum iusto, perspiciatis expedita quod nemo optio at sapiente enim, facere, nam repellendus quos quidem. Numquam quasi nisi eos alias quos assumenda neque sed exercitationem, ipsa perferendis, itaque sit. Quas vitae repudiandae dolores, impedit alias labore reprehenderit quam expedita soluta.'
// console.log(para);
// console.log(para.split(' '));//? ['Lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur,', 'adipisicing', 'elit.', 'Unde', 'esse', 'nostrum', 'iusto,', 'perspiciatis', 'expedita', 'quod', 'nemo', 'optio', 'at', 'sapiente', 'enim,', 'facere,', 'nam', 'repellendus', 'quos', 'quidem.', 'Numquam', 'quasi', 'nisi', 'eos', 'alias', 'quos', 'assumenda', 'neque', 'sed', 'exercitationem,', 'ipsa', 'perferendis,', 'itaque', 'sit.', 'Quas', 'vitae', 'repudiandae', 'dolores,', 'impedit', 'alias', 'labore', 'reprehenderit', 'quam', 'expedita', 'soluta.']
// console.log(para.split('').length);//? 364


//!--------------flat()-------------------
//? example 1
// let a=[10,15,20,[10,20,30],55,45,[25,50,75]]

// console.log(a); //? [10, 15, 20, Array(3), 55, 45, Array(3)]
// console.log(a.flat());//?  [10, 15, 20, 10, 20, 30, 55, 45, 25, 50, 75]


// //? example 2
// let x=[10,20,30]
// let y=[25,50,75]
// let arr=[10,15,20,x,55,45,y]

// console.log(arr);//? [10, 15, 20, Array(3), 55, 45, Array(3)]
// console.log(arr.flat());//?  [10, 15, 20, 10, 20, 30, 55, 45, 25, 50, 75]


// //!  Spread Operator
// let x=[1,2,3]
// let y=[4,5,6]
// let arr=[10,20,30,x,40,50,y,60]

// console.log(arr);//? [10, 20, 30, Array(3), 40, 50, Array(3), 60]

// let arr1=[10,20,30,x,40,50,...y,60] //?..x also  we can use to spread
// console.log(arr1); //? [10, 20, 30, Array(3), 40, 50, 4, 5, 6, 60]
// console.log(...arr1); 

// //todo: example
// let x=[1,2,3]
// let y=[4,5,6]
// let z=[x,y]
// console.log(z);

// let e1=[...x,y]
// console.log(e1);//?  [1, 2, 3, Array(3)]

// let e2=[x,...y]
// console.log(e2);//?  [Array(3), 4, 5, 6]

// let e3=[...x,...y]
// console.log(e3);//? [1, 2, 3, 4, 5, 6]
// console.log(...e3);//? 1 2 3 4 5 6


//! 09/07/2024-------------------------------------------------------
//! Rest Operator
//? rest is used in parameter to get the value in array
// function num(...a) {
//     console.log(a);//? [10,20,30,40,50]
//     console.log(...a);//? 10 20 30 40 50

// }
// num(10,20,30,40,50)


// //todo: example program
// let num=(...a)=>{
//    let Mp=a.map((elem)=>{
//       return elem*elem;
//    })
//    console.log(Mp);

//    let sot=Mp.sort((a,b)=>{
//       return a-b;
//    })
//    console.log(sot);

//    let filt=sot.filter((a)=>{
//       return a%2==0;
//    })
//    console.log(filt);

//    let redu=filt.reduce((prev,curv)=>{
//       return prev+curv;
//    })
//    console.log(redu);
// }
// num(5,8,6,7,4,10,2,0,3,1,9)


// //todo: example program  largest number from this array
// let arr=[25,64,4,0,36,49,16,100,9,1,81]
// let res=arr.sort((a,b)=>b-a)

// console.log(res[0]);//? 100

// //?short cut
// console.log(arr.sort((a,b)=>b-a[0])); //?[100, 81, 64, 49, 36, 25, 16, 9, 4, 1, 0]