var students = [];

function addStudent(event) 
{
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value;
    var dept = document.getElementById("dep").value;
    var cgpa = parseFloat(document.getElementById("cgpa").value);
    var gender = document.querySelector('input[name="gender"]:checked');

    students.push({
        name: name,
        email: email,
        dept: dept,
        cgpa: cgpa,
        gender: gender
    });

    showStudents();
    document.getElementById("form").reset();
}

function showStudents() 
{
    var tbody = document.getElementById("tbody");
    var output = "";

    for (var i = 0; i < students.length; i++) 
    {
        output += "<tr>";
        output += "<td>" + students[i].name + "</td>";
        output += "<td>" + students[i].email + "</td>";
        output += "<td>" + students[i].dept + "</td>";
        output += "<td>" + students[i].cgpa + "</td>";
        output += "<td>" + students[i].gender + "</td>";
        output += "<td>Delete</td>";
        output += "</tr>";
    }

    tbody.innerHTML = output;
    if (students.length == 0) 
    {
        document.getElementById("summary").innerHTML = "No Student Yet";
    } 
    else 
    {
        document.getElementById("summary").innerHTML = "Total Students: " + students.length;
    }
}