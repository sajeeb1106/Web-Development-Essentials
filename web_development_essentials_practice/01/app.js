function movieList() 
{
    var movie = document.getElementsByTagName("dt");

    var list = [];

    for (var i = 0; i < movie.length; i++)
    {
        list += (i+1) + ". " + movie[i].innerHTML + "<br>";
    }
    document.getElementById("result").innerHTML = "You plan to watch: <br>" + list;
}