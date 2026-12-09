
//function definition
function calc_avg(num1,num2){
    let total=num1+num2;
    let average=total/2;
    console.log("Total:", total);
    console.log("Average:", average);
}

//main program
//function call
calc_avg(10,20);
// console.log(total);

//function definition
function calc_avg2(num1,num2){
    let total=num1+num2;
    let average=total/2;
    console.log("Total:", total);
    console.log("Average:", average);
    return average;
}


result=calc_avg2(15,35);
console.log("Result:", result);