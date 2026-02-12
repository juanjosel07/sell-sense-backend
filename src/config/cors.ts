import { CorsOptions } from "cors";

export const corsConfig: CorsOptions = {
  origin: (origin, callback) => {
    const accessList = [process.env.CLIENT_URL];
    if (accessList.includes(origin) || process.argv[2] === "--api") {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};
