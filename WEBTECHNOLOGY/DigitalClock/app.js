let digitalClock = () => {
  let selectedElem = document.getElementsByTagName("span");
  let dateObj = new Date();
  // console.log(dateObj.getHours());

  //todo: display current hour
  let curHrs = dateObj.getHours();
  selectedElem[0].innerText = curHrs;
  //todo: display current minutes
  let curMin = dateObj.getMinutes();
  selectedElem[1].innerText = curMin;
  //todo: display current seconds
  let curSec = dateObj.getSeconds();
  selectedElem[2].innerText = curSec;

  //todo :date
  let curDate = dateObj.getDate();
  selectedElem[3].innerText = curDate;

  //todo: month
  let curMon = dateObj.getMonth() + 1;
  switch(curMon){
    case 1:curMon="Jan"
    break;
    case 2:curMon="Feb"
    break;
    case 3:curMon="March"
    break;
    case 4:curMon="April"
    break;
    case 5:curMon="May"
    break;
    case 6:curMon="June"
    break;
    case 7:curMon="July"
    break;
    case 8:curMon="August"
    break;
    case 9:curMon="Sep"
    break;
    case 10:curMon="Oct"
    break;
    case 11:curMon="Nov"
    break;
    case 12:curMon="Dec"
    break;

    default: curMon="invalid";


  }
  selectedElem[4].innerText = curMon;
  //todo:year
  let curYear = dateObj.getFullYear();
  selectedElem[5].innerText = curYear;


  //todo:day
  let curDay = dateObj.getDay()+1

switch(curDay){
   
    case 1:curDay="monday"
    break;
    case 2:curDay="tuesday"
    break;
    case 3:curDay="wednesday"
    break;
    case 4:curDay="thursday"
    break;
    case 5:curDay="friday"
    break;
    case 6:curDay="saturday"
    break;
    case 7:curDon="sunday"
    break;
    default:console.log("invalid");

}
  selectedElem[6].innerText = curDay;
  selectedElem[7].innerText=dateObj.toLocaleTimeString()
selectedElem[8].innerText=dateObj.toLocaleDateString()

// selectedElem[6].innerText=curDay;     let curTime=dateObj.toLocaleTimeString()
// selectedElem[7].innerText=curTime;
// let curDat=dateObj.toLocaleDateString()
// selectedElem[8].innerText=curDat;
};


//!----------easy method

