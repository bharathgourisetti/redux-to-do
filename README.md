# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


commands used to installation
==============================
npm create viet@latest
cd redux-to-do
npm install
npm run dev
npm install react-redux redux redux-thunk
npm install redux-devtools-extension --legacy-peer-deps


structure
==========
in store we store our reducers states

first we perform action ex say add >> when we click on add we use usedispatch to perform action method it goes to action method in actions and in that we use redux thunk by nested methods in that we dispatch the method after our logic performed >> it gose to reducer after dispatch in that based on type and payload it sets the reducer state.

simple way to understand >> Actions >> Reducers >> Store 