import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

// function MyApp() {
//   return (
//     <>
//       <h1>I am MyApp Function</h1>
//     </>
//   );
// }

const ReactElement = React.createElement(
  "a",
  {
    href: "https://google.com",
    target: "_blank",
  },
  "Google.com",
);

ReactDOM.createRoot(document.getElementById("root")).render(ReactElement);
