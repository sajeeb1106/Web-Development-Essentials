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