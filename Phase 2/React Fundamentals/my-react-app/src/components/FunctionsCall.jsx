function FunctionsCall() {
  function getData() {
    let name = "Bikas";
    let age = "22";

    return { name, age };
  }

  const data = getData();

  return (
    <>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
    </>
  );
}

export default FunctionsCall;