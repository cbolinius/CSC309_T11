import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT || 3000;
import app from "./index.js";

//const server = app.listen(port, () => {
//    console.log(`Server running on port ${port}`);
//});

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Listening on 0.0.0.0 (all interfaces)`);
    console.log(`CORS enabled for: ${process.env.FRONTEND_URL}`);
});

server.on("error", (err) => {
    console.error(`cannot start server: ${err.message}`);
    process.exit(1);
});