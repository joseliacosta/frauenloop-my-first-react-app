function List({ courses }) {
  return (
    <ul>
      {courses.map((course) => (
        <li>{course}</li>
      ))}
    </ul>
  );
}

export default List;
