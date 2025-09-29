//! 10/07/2024---------------------------------------------------------------------------------

// let str='welcome'
// console.log(str);//? welcome
// console.log(typeof str);//? string

// let str1=String('hello')
// console.log(str1);//? hello
// console.log(typeof str1);//? string

// //! concatenatiom
// let fnm='Dinga'
// let lnm='Raja'
// console.log('my name is '+ fnm+" "+ lnm);//? my name is Dinga Raja
// console.log('my name is',fnm,lnm);//? my name is Dinga Raja

// //todo : Interpolation
// console.log(`my name is ${fnm} ${lnm}`);//? my name is Dinga Raja

// //todo : concat()

// console.log("my name is " +fnm.concat(' ').concat(lnm));//? my name is Dinga Raja

// //todo: startsWith() and endsWith()
// let str='Javascript'
// console.log(str);//? Javascript

// let sw=str.startsWith('j')
// console.log(sw);//? false

// console.log(str.startsWith('J'));//? true
// console.log(str.startsWith('a',3));//? true  

// console.log(str.endsWith('t'));//? true
// console.log(str.endsWith('T'));//? false
// console.log(str.endsWith('p',9));//? true  

// //todo: UpperCase(), LowerCase()
// let para='Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor quis ducimus perferendis aspernatur, facere eos incidunt deserunt voluptatibus fuga vitae consectetur itaque voluptatum provident commodi!'

// console.log(para);
// console.log(para.toLowerCase());
// console.log(para.toUpperCase());

// //todo: chatAt() ,charCodeAt()
// let str='javascritpt'
// console.log(str);//? javascript

// console.log(str.charAt(1));//? a
// console.log(str.charAt(12)); //? nothing

// console.log(str.charCodeAt(1));//? gives ascii value 97
// console.log(str.charCodeAt(12));//? NaN

// //todo: subString() ,substr() ,slice()
//  let str='Javascript'
// console.log(str);
// console.log(str.substring(0,4));//? java
// console.log(str.substring(2,6));//? vasc
// console.log(str.substring(6,9));//? rip

// console.log(str.substr(0,4));//? java
// console.log(str.substr(1,4));//? avas
// console.log(str.substr(2,5));//? vascr
// console.log(str.substr(6,3));//? rip


// console.log(str.slice(1,5));//? avas
// console.log(str.slice(-8,8));//? vascri
// console.log(str.slice(-2,2));//? nothing

// //todo: repeat()
// let str=' welcome'
// console.log(str);
// //? console.log(str.concat(' ').repeat(100));
// console.log(str.repeat(100));

// //todo : trim()
// let str='  tell me something..!  '
// console.log(str);
// console.log(str.length);

// let t1=str.trim()
// console.log(t1);
// console.log(t1.length);
                                
// let t2=str.trimStart()
// console.log(t2);
// console.log(t2.length);

// let t3=str.trimEnd()
// console.log(t3);
// console.log(t3.length);

//todo: String.fromCharCode()
// console.log(String.fromCharCode(65,90,97,122));

// function alpha(a,b) {
//     for(let i=a;i<=b;i++){
//         console.log(i+" = " +String.fromCharCode(i));
//     }
    
// }
// console.warn("UPPER CASE");
// alpha(65,90)
// console.warn("lower case");
// alpha(97,122)

//! window.screen,window.location, window.navigation, window.history ,window.document




