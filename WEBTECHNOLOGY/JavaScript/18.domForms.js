//! 16/07/2024--------------------------------------------------------------------------

// let printName=(e)=>{
//     e.preventDefault()

//    // let fnm=document.getElementsByName('fnm')[0]

//    let fnm=document.getElementsByName('fnm')[0].value

//   console.log(fnm);
// }

let printName = (e) => {
  e.preventDefault();

  let result = document.getElementsByClassName("result");

  let fnm = document.getElementsByName("fnm")[0].value;
  let lnm = document.getElementsByName("lnm")[0].value;
  result[0].innerText = `my name is ${fnm} ${lnm}`;
};
//!---------17/07/2024

let result = document.getElementsByClassName("result");

let ageCalculator = (e) => {
  e.preventDefault();
  // console.log(e);
  let fnm = e.target[0].value;
  let dob = e.target[1].value;
  // console.log(dob.slice(0,4));
  let dobYear = dob.slice(0, 4);
  let dateObj = new Date();
  let age = dateObj.getFullYear() - dobYear;
//   console.log(age);
result[1].innerText=`${fnm} age is ${age}`
}
