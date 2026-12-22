const ArrayTask3 = () => {
  const courses = [
    "React JS",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap"
  ];

  return (
    <div>
      <h2>Available Courses</h2>

      {courses.map((course, index) => (
        <div key={index}>
          <p>{course}</p>
        </div>
      ))}
    </div>
  );
};

export default ArrayTask3;