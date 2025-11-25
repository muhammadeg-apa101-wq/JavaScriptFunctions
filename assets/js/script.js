//7 ve 3-e bolunme yoxlamasi
function NumberDivideCheck(num)
{
    if(num % 7 == 0 && num % 3 == 0){
        return true;
    }else{
        return false;
    }
}
console.log(NumberDivideCheck(21));
console.log(NumberDivideCheck(20));
//faktorial hesablama
function NumFactorial(num){
    if(num < 0){
        return -1;
    }
    else if(num == 0){
        return 1;
    }
    else{
        return (num * NumFactorial(num - 1));
    }
}
console.log(NumFactorial(5));
console.log(NumFactorial(0));
console.log(NumFactorial(-2));
//arraydeki cut ededlerin cemi
function ArrayEvenSum(arr)
{
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 == 0){
            sum += arr[i];
        }
    }
    return sum;
}
console.log(ArrayEvenSum([1,2,3,4,5,6]));
console.log(ArrayEvenSum([11,13,15]));
// mail check ve parol check
function MailAndPassCheck(mail, pass)
{
    if(mail === "emil@code.edu.az" && pass === "12345"){
        return "Girish ugurludur";
    }else{
        return "Mail ve ya parol sehvdir";
    }
}
console.log(MailAndPassCheck("emil@code.edu.az", "12345"));
console.log(MailAndPassCheck("baloglan@code.edu.az", "54321"));
// arraydeki cut ededlerin cemi
function ArrayEvenNumbersSum(arr)
{
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 == 0){
            sum += arr[i];
        }
    }
    return sum;
}
console.log(ArrayEvenNumbersSum([10,15,20,25,30]));
// arraydeki tek ededlerin cemi
function ArrayOddNumbersSum(arr)
{
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 != 0){
            sum += arr[i];
        }
    }
    return sum;
}
console.log(ArrayOddNumbersSum([10,15,20,25,30]));