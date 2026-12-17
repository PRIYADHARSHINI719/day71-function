function cal(marks){
    if(marks>=90){
        return"A+";
    }
    else if(marks>=75){
        return"A";
    }
    else if(marks>=60){
        return"B";
    }
    else if(marks>=50){
        return"C";
    }
    else{
        return"Fail";
    }
}
console.log(cal(95));
console.log(cal(80));
console.log(cal(65));
console.log(cal(55));
console.log(cal(40));