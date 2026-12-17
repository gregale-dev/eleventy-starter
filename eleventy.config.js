export default function (config) {
  config.addPassthroughCopy("src/site.css");
  config.addPassthroughCopy("src/ready.txt");
  return { dir: { input: "src", output: "_site" } };
}
