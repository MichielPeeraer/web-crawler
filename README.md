# Web Crawler

A concurrent web crawler built with TypeScript that recursively crawls websites, extracts page content, and generates structured reports. It handles concurrent requests, normalizes URLs to avoid duplicates, and captures headings, paragraphs, links, and images from each page.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)

## Installation

```bash
git clone https://github.com/your-username/web-crawler.git
cd web-crawler
npm install
```

## Development

| Script           | Description                       |
| ---------------- | --------------------------------- |
| `npm run start`  | Run the crawler using `tsx`       |
| `npm run test`   | Run tests with Vitest             |
| `npm run format` | Format source files with Prettier |

## Usage

```bash
npm run start <URL> <maxConcurrency> <maxPages>
```

Crawls the website starting from the given URL with the specified concurrency level and page limit.

**Arguments:**

- `<URL>`: Starting URL to crawl (e.g., `https://blog.boot.dev`)
- `<maxConcurrency>`: Number of concurrent HTTP requests (e.g., `5`)
- `<maxPages>`: Maximum number of pages to crawl (e.g., `100`)

**Example:**

```bash
npm run start https://blog.boot.dev 5 100
```

The crawler will save results to `report.json` in the project root.

## Features

### Page Data Extraction

For each crawled page, the crawler extracts:

- **Heading**: The first `<h1>` or `<h2>` tag content
- **First Paragraph**: The first `<p>` tag (from `<main>` if available)
- **Outgoing Links**: All URLs found in `<a>` href attributes (converted to absolute URLs)
- **Image URLs**: All URLs found in `<img>` src attributes (converted to absolute URLs)

### URL Normalization

The crawler uses URL normalization to detect when two different URLs refer to the same web page. This helps avoid duplicate crawls and ensures accurate tracking of visited pages.

The normalization process:

- Removes the protocol (`http://` or `https://`)
- Lowercases the hostname
- Removes default ports (`443` for HTTPS, `80` for HTTP)
- Keeps non-default ports
- Removes trailing slashes from non-root paths
- Preserves query strings
- Ignores URL fragments

**Examples:**

```
https://blog.boot.dev/path → blog.boot.dev/path
https://BLOG.BOOT.DEV/path → blog.boot.dev/path
https://blog.boot.dev:443/path → blog.boot.dev/path
https://blog.boot.dev/path/ → blog.boot.dev/path
https://blog.boot.dev → blog.boot.dev
https://blog.boot.dev/ → blog.boot.dev
```

### Concurrent Crawling

The crawler respects concurrency limits to avoid overwhelming target servers. Control parallelism with the `maxConcurrency` parameter.

### Reporting

Results are saved to a JSON file containing all crawled pages sorted by URL, including extracted data for each page.

## Testing

Run the full test suite:

```bash
npm run test
```

Tests are located in `src/crawl.test.ts` and cover URL normalization edge cases and the core crawler functionality.

## Project Structure

```
src/
├── crawl.ts       # Core crawler logic, URL extraction, and normalization
├── crawl.test.ts  # Unit tests for crawler functions
├── report.ts      # JSON report generation
└── index.ts       # CLI entry point
```

## Report Format

The `report.json` file contains an array of objects with the following structure:

```json
[
    {
        "url": "https://example.com/page",
        "heading": "Page Title",
        "first_paragraph": "First paragraph content...",
        "outgoing_links": [
            "https://example.com/link1",
            "https://example.com/link2"
        ],
        "image_urls": ["https://example.com/image.png"]
    }
]
```

## License

MIT License.

---

_Created for learning and demonstration purposes._
