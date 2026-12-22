import ArrayTask1 from "./ArrayTask1";
import ArrayTask2 from "./ArrayTask2";
import ArrayTask3 from "./ArrayTask3";

const App = () => {
    // Object Rendering - Task 1
const student = {
  name: "Sonia",
  age: 22,
  course: "React JS",
  city: "Chennai"
};

// Object Rendering - Task 2
const employee = {
  name: "Sonia",
  role: "Web Developer",
  salary: 25000,
  location: "Chennai"
};

// Object Rendering - Task 3
const product = {
  name: "Laptop",
  price: 50000,
  category: "Electronics",
  brand: "Dell"
};
  return (
    <div>
      <ArrayTask1 />
      <ArrayTask2 />
      <ArrayTask3 />
    
    <h1>Object Rendering</h1>

<h2>Task 1 - Student</h2>
<p>Name: {student.name}</p>
<p>Age: {student.age}</p>
<p>Course: {student.course}</p>
<p>City: {student.city}</p>

<h2>Task 2 - Employee</h2>
<p>Name: {employee.name}</p>
<p>Role: {employee.role}</p>
<p>Salary: {employee.salary}</p>
<p>Location: {employee.location}</p>

<h2>Task 3 - Product</h2>
<p>Name: {product.name}</p>
<p>Price: {product.price}</p>
<p>Category: {product.category}</p>
<p>Brand: {product.brand}</p>
</div>
  );
};

export default App;