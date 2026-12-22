const App = () => {
  const courses = [
    "React JS",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap"
  ];

  return (
    <div>
      <h2>Course Names</h2>

      {courses.map((course, index) => (
        <p key={index}>{course}</p>
      ))}
    </div>
  );
};

export default App;