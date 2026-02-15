import { Elysia, t } from "elysia";
import { generateBasic, generateCombo, generateWithNumber } from "./generate";

const app = new Elysia()

app.get("/", () => "Nothing here, head to /hello")


app.get("/generate", () => generateBasic())

app.get('/generateCombo', () => generateCombo())


app.get("/generateWithPrefix/:prefix", ({ params: { prefix } }) => prefix + generateBasic())

app.get("/generateWithSuffix/:suffix", ({ params: { suffix } }) => generateBasic() + suffix)

app.get("/generateWithNumber", () => generateWithNumber())

//TODO make a single route that generates one name based on a defined config.

app.listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
