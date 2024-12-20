const VARIABLES = {
  production: {
    baseURL: "https://wapi.yaper.co",
    superAdminEmail: "harshad.bhosale1400@gmail.com",
  },
  development: {
    baseURL: "http://localhost:8888",
    superAdminEmail: "harshad.bhosale1400@gmail.com",
  },
};

// change this

// const ENVIRONMENT = "production";
const ENVIRONMENT = "development";
export const APP_VARIABLES = VARIABLES[ENVIRONMENT];
