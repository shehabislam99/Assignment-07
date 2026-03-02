1.What is JSX, and why is it used?
Ans:JXS Looks like HTML but not.Its more readable and expressive.Its write UI and logic together.Its compiled regular JavaScript using tools like Babel.

2.What is the difference between State and Props?
Ans:State:
(i)Its managed by component.
(ii)Use case for dynamic data that changes inside the component.
Props:
(i)Its passed to parent to child.
(ii)Use case for configuration or input from parent.

3.What is the useState hook, and how does it work?
Ans:useState hook is a term of react its let you state to function component.When the state changes using state variable and react re-renders the component with the new value.

4.How can you share state between components in React?
Ans:Several ways of share state between components in React,
(i)Context API:Used for global state sharing (like theme, user, etc.) without prop drilling.
(ii)Custom Hooks: Use it to extract and share stateful logic, including state and side effects, across multiple components.
(iii)State management libraries:For large-scale, complex applications, dedicated state management libraries offer more advanced features and structure.e.g-redux,zustand,recoil etc.

5.How is event handling done in React?
Ans:It's similar to plain HTML but with some key syntac and functional differences.In React, event handling is done by passing a function as a prop to a built-in JSX element.
