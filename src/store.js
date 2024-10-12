import { configureStore } from "@reduxjs/toolkit";

const reducer = (state = {}, action) => {
  switch (action.type) {
    case "USER":
      return { ...state, user: { ...action.payload } };
    case "TOKEN":
      return { ...state, token: { ...action.payload } };
    case "PARAMS":
      return { ...state, params: { ...action.payload } };
    case "LOG_OUT":
      return { intro: { intro: true } };
    default:
      return { ...state };
  }
};

export const store = configureStore({ reducer });
