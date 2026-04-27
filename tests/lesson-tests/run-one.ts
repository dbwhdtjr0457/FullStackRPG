import { runWithOptionalServer } from "./_helpers";
import { lessonTests } from "./tests";

const lessonId = process.argv[2];

if (!lessonId) {
    console.error("Usage: npm run test:lesson -- lesson-1-5");
    process.exit(1);
}

const test = lessonTests.find((lessonTest) => lessonTest.id === lessonId);

if (!test) {
    console.error(`Unknown lesson test: ${lessonId}`);
    console.error(`Available tests: ${lessonTests.map((lessonTest) => lessonTest.id).join(", ")}`);
    process.exit(1);
}

runWithOptionalServer([test]).catch((error) => {
    console.error(`${lessonId} failed.`);
    console.error(error);
    process.exit(1);
});
