"use client"
import { Provider } from "react-redux";
import Home from "./pages/Home/page";
import store from "./store";

export default function App() {
  return (
    <>
      <Provider store={store}>
        <Home />
      </Provider>
    </>
  );
}
