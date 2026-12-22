
function Student() {
  let studentName = "Arun";
  let age = 22;
  let course = "React JS";
  let isActive = true;
  let fees = 15000;

  return (
    <div>
      <h3>Student Name: {studentName}</h3>
      <h3>Age: {age}</h3>
      <h3>Course: {course}</h3>
      <h3>Status: {isActive ? "Active" : "Inactive"}</h3>
      <h3>Fees: {fees}</h3>
    </div>
  );
}

export default Student;