import { runWithOptionalServer } from "./_helpers";
import { lessonTests } from "./tests";

runWithOptionalServer(lessonTests).catch((error) => {
    console.error("Lesson tests failed.");
    console.error(error);
    process.exit(1);
});
