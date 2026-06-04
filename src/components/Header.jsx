function Header(props) {
  const { title } = props;

  console.log(props);
  //   const title = "Joke Classroom";

  //   const user = { name: "Arti", age: 30 };
  //   user.name;

  //Destructuring / zberthen
  //   const { name, age } = user;

  //   const { title, subtitle } = props;

  //{} javascript expression brenda JSX

  return (
    <div>
      <h1>{title}</h1>
      <p style={{ color: "red" }}>Learn React with funny jokes</p>
    </div>
  );
}

//Disa rregulla te JSX
//className jo class
// style

export default Header;
