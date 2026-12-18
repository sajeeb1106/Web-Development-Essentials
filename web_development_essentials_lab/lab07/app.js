var students = [];

function addStudent(event) 
{
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value;
    var dept = document.getElementById("dep").value;
    var cgpa = parseFloat(document.getElementById("cgpa").value);
    var gender = document.querySelector('input[name="gender"]:checked').value;

    students.push({
        name: name,
        dept: dept,
        gender: gender,
        cgpa: cgpa
    });

    showStudents();
    document.getElementById("form").reset();
}

function showStudents()
{
    var row = "";

    for(var i=0; i<students.length; i++)
    {
        let student = students[i];

        row += "<tr>" + 
                "<td>"+(i+1)+"</td>" +
                "<td>"+student.name+"</td>" +
                "<td>"+student.dept+"</td>" +
                "<td>"+student.gender+"</td>" +
                "<td>"+student.cgpa+"</td>" +
                "<td><button onclick='removeStudent("+i+")'>Delete</button></td>" +
                "</tr>";
    }
    document.getElementById("tbody").innerHTML = row;

    var sum = document.getElementById("summary");

    if(students.length == 0)
    {
        sum.innerHTML = "No students to display.";
    } 
    else 
    {
        sum.innerHTML = "Total students: " + students.length;
    }
}

function removeStudent(index){
    students.splice(index, 1);
    showStudents();
}