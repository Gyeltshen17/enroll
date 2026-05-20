const BASE_URL = "http://localhost:8080";

// ✅ ADD COURSE
function addCourse() {
    const cid = document.getElementById("cid").value;
    const name = document.getElementById("name").value;

    fetch(`${BASE_URL}/course/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            cid: cid,
            coursename: name
        })
    })
    .then(res => res.json())
    .then(data => {
        alert("Course added!");
        console.log(data);
        getCourses(); // refresh list
    })
    .catch(err => console.error(err));
}

// ✅ GET ALL COURSES
function getCourses() {
    fetch(`${BASE_URL}/courses`)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("courseList");
        list.innerHTML = "";

        data.forEach(course => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${course.cid} - ${course.coursename}
                <button onclick="deleteCourse('${course.cid}')">Delete</button>
                <button onclick="updateCourse('${course.cid}')">Update</button>
            `;
            list.appendChild(li);
        });
    })
    .catch(err => console.error(err));
}

// ✅ DELETE COURSE
function deleteCourse(cid) {
    fetch(`${BASE_URL}/course/delete/${cid}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(() => {
        alert("Deleted!");
        getCourses();
    });
}

// ✅ UPDATE COURSE
function updateCourse(cid) {
    const newName = prompt("Enter new course name:");

    fetch(`${BASE_URL}/course/update/${cid}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            coursename: newName
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Updated!");
        getCourses();
    });
}