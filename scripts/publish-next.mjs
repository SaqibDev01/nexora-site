// Publishes the next queued article: moves one item from the queue into
// content.json with today's date. Run by the GitHub Action each day.
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "src/data/content.json";
const QUEUE = ".scheduler/queue.json";

const content = JSON.parse(readFileSync(BASE, "utf8"));
let queue = [];
try {
  queue = JSON.parse(readFileSync(QUEUE, "utf8"));
} catch {
  queue = [];
}

if (!Array.isArray(queue) || queue.length === 0) {
  console.log("Queue empty — nothing to publish today.");
  process.exit(0);
}

const article = queue.shift();
article.publishedAt = new Date().toISOString().slice(0, 10);

if (content.posts.some((p) => p.slug === article.slug)) {
  console.log("Slug already exists, skipping duplicate:", article.slug);
} else {
  content.posts.push(article);
}

content.posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
content.posts.forEach((p, i) => (p.id = "p" + (i + 1)));

writeFileSync(BASE, JSON.stringify(content, null, 2));
writeFileSync(QUEUE, JSON.stringify(queue, null, 2));

console.log("Published:", article.title);
console.log("Live articles:", content.posts.length, "| queue remaining:", queue.length);
