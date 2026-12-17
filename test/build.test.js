import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = path => readFileSync(join("_site", path), "utf8");

test("the home page links to the directory URL", () => {
  assert.match(read("index.html"), /href="\/field-guide\/"/);
  assert.match(read("field-guide/index.html"), /<h1>[^<]+<\/h1>/);
});

test("the error page and every internal link resolve in the output", () => {
  for (const path of ["index.html", "field-guide/index.html", "404.html"]) {
    const page = read(path);
    assert.match(page, /href="\/site.css"/);
    for (const [, href] of page.matchAll(/href="(\/[^"]*)"/g)) {
      assert.ok(read(href.endsWith("/") ? href + "index.html" : href).length);
    }
  }
});

test("the readiness probe has its own file", () => {
  assert.equal(read("ready.txt").trim(), "ready");
});
