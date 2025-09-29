let dateObj=new Date()
console.log(dateObj);//? Tue Jul 09 2024 21:06:18 GMT+0530 (India Standard Time)
console.log(typeof dateObj);//object

// let cursec=dateObj.getSeconds()
// console.log("seconds= " + cursec);

//? for time 
let curhour=dateObj.getHours()
let curminute=dateObj.getMinutes()
let cursec=dateObj.getSeconds()
console.log(curhour+ ":" + curminute +":"+ cursec);
 
// console.log("hours= " + curhour);
// console.log("minutes= " + curminute);
// console.log("seconds= " + cursec);


//? for date
let curdate=dateObj.getDate()
let curday=dateObj.getDay()
let curmonth=dateObj.getMonth()+1
let curyear=dateObj.getFullYear()
console.log(curdate+":" +curday+ ":" + curmonth +":"+ curyear);

