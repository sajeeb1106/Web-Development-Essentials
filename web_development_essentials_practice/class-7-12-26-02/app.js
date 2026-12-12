function giveAdvice()
{
    var temp = 24;
    var msg;

    if(temp < 15)
    {
        msg ="The Temprature is " + temp + " degrees Celsius. " + "It's quite cold outside. Make sure to wear warm clothing.";
    }
    else if(temp >= 15 && temp <= 30)
    {
        msg ="The Temprature is " + temp + " degrees Celsius. " + "The weather is pleasant today. Enjoy your day!";
    }
    else
    {
        msg = "The Temprature is " + temp + " degrees Celsius. " + "It's quite hot outside. Make sure to stay hydrated and wear light clothing.";
    }

    document.getElementById("advice").innerHTML = msg;
    // var msg1 = "The temperature is " + temp + " degrees Celsius. " + msg;
    // alert(msg1);
}