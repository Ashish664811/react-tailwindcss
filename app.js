/*
    <div id="parent">
        <div id="child">
            <h1>hello world from react</h1>
        </div>

    </div>

    
  */

const parent = React.createElement(
  "div",
  { id: "parent" },
  [React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "hii world from react"),
    React.createElement("h2", {}, "hello i am h2"),
  ]),React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "hii world from react"),
    React.createElement("h2", {}, "hello i am h2"),
  ])],
);

//   const heading = React.createElement('h1',{id:"heading"},"heloo world fromm reacttt");

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("header"));
root.render(parent);
