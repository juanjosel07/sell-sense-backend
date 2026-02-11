import colors from "colors";
import server from "./server";

const port = process.env.port || 3000;

server.listen(port, () => {
  console.log(colors.green.bold(`Server running on port ${port}`));
});
