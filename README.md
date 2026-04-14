1. Component Architecture & Design
Focuses on building a flexible and maintainable UI structure.

Splitting Components by Feature & State: Organizing the UI into independent, reusable units based on their specific functionality.

Fragments: Using <></> to group multiple elements without adding unnecessary nodes to the DOM.

Forwarding Props: Passing all received props to inner elements to ensure wrapper components remain flexible.

Dynamic Component Types: Setting component tags (e.g., button, div) dynamically based on props.

Multiple JSX Slots: Passing multiple sets of JSX content into a single component for complex layouts.

2. Advanced State Management
The "brain" of the game, ensuring data flows correctly between players and the board.

Lifting State Up (Core Concept): Moving state to the closest common ancestor so multiple child components can share and stay in sync with the same data.

Immutable State Updates: Always creating copies of objects and arrays before updating them to ensure React detects changes correctly and maintains a predictable history.

Updating State Based on Previous State: Using the functional update pattern (prev => ...) to ensure state transitions are accurate, especially when updates happen in quick succession.

Two-Way Binding: Synchronizing internal state with user input fields so that the UI and data are always perfectly aligned.

Component Isolation: Understanding that each component instance maintains its own independent state.

3. Logic Optimization & Derived Values
How to handle game rules (like winning and draws) efficiently.

Derived State (Computed Values): Calculating values (like the winner or a draw) directly from existing state during rendering, rather than creating redundant useState hooks.

Avoiding Intersecting/Unnecessary State: Minimizing the number of state variables to reduce bugs and simplify the component's lifecycle.

Conditional Content: Rendering the "Game Over" screen or disabling buttons based on the current state of the game.

Outsourcing Data: Moving static data or complex logic into separate files to keep components clean and focused.
