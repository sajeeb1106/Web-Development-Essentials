function movielist() 
{
    var title = document.getElementsByTagName("dt");
    
    var list = [];
    for (var i = 0; i < title.length; i++) 
    {
        list += (i+1)+ (". ") + title[i].innerHTML + "<br>";
    }
    document.getElementById("result").innerHTML = 
    "You plan to watch" + " movies:<br>" + list;
}