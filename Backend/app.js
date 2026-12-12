
//holiiiisSS

require("dotenv").config();

const express = require("express");
const cors = require("cors");


let recuperacionRoutes = require("./src/routes/recuperacionRoutes");
let usuarioRoutes = require("./src/routes/usuarioRoutes");


let app = express();


app.use(express.json());
app.use(cors());


app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/usuarios", usuarioRoutes);


let port = process.env.PORT;

app.listen(port, () => {
    console.log("servidor ejecutandose bien " + port);
});
>>>>>>> d507feb58497ac7193417c341a3ce262caeba26b
