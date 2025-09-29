// //!Operators  19/06/2024

// let a=10
// let b=20
// let c='10'
// let sum=a+b
// console.log(sum);//?30

// let sum1=a+c
// console.log(sum1);//?1010

// let d='Hai'
// let sum2=b+d
// console.log(sum2);//?20Hai

// let e='420'
// console.log(d+e);//? Hai420
// console.log(d,e);//? Hai 420  if we use comma it will give space and concatenation

// //!-------------------------------------------------
 //console.log(10+20);//30
// console.log(10+'10');//1010
// console.log(10,'10');//10 '10'  like string only it will give

// console.log(10+true);//11
// console.log(10+Number(true));//11
// console.log(10+'true');//10true

// let x=false+true
// console.log(x);//1
// console.log(typeof x);//number


// console.log(10+20+'20');//3020
// console.log(10+'20'+20);//102020
// console.log(10+true+'20');//1120
// console.log(true+10+'10'+10+10);//11101010
// console.log(true+'true'+10+20);//truetrue1020

// console.log(10-true)//9
// console.log(10-'true');//NaN
// console.log(100-10);//90
// console.log(100-"10");//90

// let a=100
// let b="10"
// let s=a+b //for * / % - number will be result  
// //? for + concatenation
// console.log(s);//10010
// console.log(typeof s);//string


// console.log(true+false+'100'-10);//1090
// console.log('3'+'3'-'3');//30


 //!20/06/2024------------------------------------------------
// console.log(10-true+10);//19
// console.log(10-"true"+10);//NaN

// console.log(undefined + 10);//NAN
// console.log(undefined + '10');//undefined10

// console.log(Number(undefined));//NaN

// console.log(null+10);//10 

// console.log(1 + undefined);//NaN
// console.log(1 + NaN);//NaN
// console.log(undefined + undefined);//NaN
// console.log(NaN + NaN);//NaN
// console.log(null + undefined);//NaN
// console.log(null - undefined);//NaN
// console.log(null - "undefined");//NaN
// console.log(null + "undefined");//nullundefined

// console.log(undefined+'NaN'+true+null);//undefinedNaNtruenull
// console.log(undefined+'NaN'+true-null);//NaN 

// //!---------------------------------------------------
// let exp= 10+20/5*4-1
// console.log(exp);  //?25

// //!Relational operators
// console.log(10==10);//true
// console.log(10=='10');//true

// console.log(10===10);//true
// console.log(10==='10');//false  

// let a=10;
// let b='10'

// console.log(a==b);//true
// console.log(a===b);//false
// console.log(typeof(a), typeof(b));//number string

// console.log(true==1);//true
// console.log(true===1);//false 


//! 21/06/2024
//! logical operators

// let exp=(10===10) && (100==='100')
// console.log(exp); //? false

// console.log(10===10);
// console.log(100==="100");
// console.log(true&&false); 

// let r1=(10===10)
// console.log(r1);

// let r2=(100==='100')
// console.log(r2);

// let res=(r1 && r2)
// console.log(res); 

// let exp=(10!=='10') &&(true==1)&&(true!==1) &&(false===0)
// console.log(exp);

// console.log(10!=='10');//true
// console.log(true==1);//true
// console.log(true!==1);//true
// console.log(false===0);//false
// console.log(true&&true&&true&&false);//? false

// let exp1=(10!=='10') &&(true==1)&&(true!==1) || (false===0)
// console.log(exp1);//?true

//! 22/06/2024
// //! Bitwise Operator
// console.log(5 & 1);//1
// console.log(5 | 1);//5 


// //!Assigment Operator and short hand operator
// let x=10
// console.log(x);//10

// x=x+1
// console.log(x);//11

// x=x*2
// console.log(x);//22

// x=x/2
// console.log(x);//11

// x=x-5
// console.log(x);//6 

// let x=10
// console.log(x);//10

// x+=1
// console.log(x);//11

// x*=3
// console.log(x);//33

// x-=3
// console.log(x);//30

// x/=10
// console.log(x);//3 

// //!Unary Operator
// let a= 10++ + ++20 //? invalid left hand  postfix expression
// console.log(a);

// let a=10;
// let res=a++ + ++a + a-- + --a
// console.log(res);//44 

//! 24/06/2024
// //! Conditional Operators (or) ternary operator
// let a=10
// let b='10';
// let c=a;//give semicolon in this  else  type error
// (a===b)?console.log('Hello'):console.log('Bye');//give semicolon here else type error console is not a function
//  //Bye
// (a===c)?console.log("welcome"):console.log("tata");//welcome */

// //? example
// let x=10
// let y='10';
// (x==y)?console.log("yes, it is true"):console.log("yes, it is false");//yes, it is true

// (x!==y)?console.log("yes, it is true"):console.log("yes, it is false") // yes, it is true

// (x===y)?console.log("yes, it is true"):console.log("yes, it is false");

// (x!=y)?console.log("yes, it is true"):console.log("yes, it is false");//yes, it is false


