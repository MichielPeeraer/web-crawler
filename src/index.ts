import { crawlSiteAsync } from "./crawl.js";
import { writeJSONReport } from "./report.js";

async function main() {
    const args = process.argv.slice(2);

    if (args.length < 3) {
        console.error("Error: missing baseURL argument");
        console.error(
            "# Usage: npm run start <URL> <maxConcurrency> <maxPages>",
        );
        process.exit(1);
    }
    if (args.length > 3) {
        console.error("Error: only one baseURL is expected");
        console.error(
            "# Usage: npm run start <URL> <maxConcurrency> <maxPages>",
        );
        process.exit(1);
    }

    const baseURL = args[0];
    const maxConcurrency = Number(args[1]);
    const maxPages = Number(args[2]);

    if (!Number.isFinite(maxConcurrency) || maxConcurrency <= 0) {
        console.error("Invalid maxConcurrency");
        process.exit(1);
    }
    if (!Number.isFinite(maxPages) || maxPages <= 0) {
        console.error("Invalid maxPages");
        process.exit(1);
    }

    console.log(`Starting crawler at: ${baseURL}`);
    console.log("=".repeat(100));

    const pages = await crawlSiteAsync(baseURL, maxConcurrency, maxPages);

    const firstPage = Object.values(pages)[0];
    if (firstPage) {
        console.log(
            `First page record: ${firstPage["url"]} - ${firstPage["heading"]}`,
        );
    }

    console.log("=".repeat(100));
    console.log("Finished crawling.");

    writeJSONReport(pages, "report.json");

    process.exit(0);
}

main();
