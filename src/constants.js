const VARIABLES = {
  production: {
    baseURL: "https://wapi.yaper.co",
  },
  development: { baseURL: "http://localhost:8888" },
};

const ENVIRONMENT = "production";
// const ENVIRONMENT = "development";
export const APP_VARIABLES = VARIABLES[ENVIRONMENT];
