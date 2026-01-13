const heading = React.createElement("div", { id: "title" }, [
  React.createElement("h1", {}, "Hello "),
  React.createElement("h2", {}, "World from React!"), //Nested element
]); //javascript object representation of the UI
const root = ReactDOM.createRoot(document.getElementById("root")); //ReactDOM helps to connect React with DOM
root.render(heading); //passing the heading object to root to render on the DOM
