// import { create } from "zustand";

// type TState = {
//   stateName: boolean;
//   setterName: () => Promise<void>;
// };

// const useStore = create<>((get, set) => ({
//   stateName: false,

//   setterName: async () => {
//     set((state) => {
//       return {stateName: !state.stateName};
//     });
//   },
// }));

// export { useStore };

// const setterName = useStore((state) => (state.setterName)); // for access to global state (component doesn't re-render on every member change *prefered method*)
// const {stateName, setterName} = useStore(); // for access to global state (component re-render on every member change)
