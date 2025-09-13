var stuobj={name:"Esther",gender:"female"};
var myJSON=JSON.stringify(stuobj);
document.getElementById("jsonfor").innerHTML=myJSON;
var stuobj=JSON.parse(myJSON)
document.getElementById("result").innerHTML = stuobj;
document.getElementById("nam").innerHTML = stuobj.name;
function displayer(value)
{
    document.getElementById("callbackresult").innerHTML = value;


}
function calculator(num1,num2,callback)
{
    let sum=num1+num2;
    callback(sum);
}
calculator(5,5,displayer);