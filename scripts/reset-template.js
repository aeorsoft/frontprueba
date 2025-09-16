#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");

const TEMPLATE_PATHS = [
  "src/app/api/tasks",
  "src/app/tasks",
  "src/app/page.tsx",
  "src/components/marketing",
  "src/features/tasks",
];

const PLACEHOLDER_PAGE = `export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 py-16">
      <h1 className="text-3xl font-semibold">Welcome to your clean slate</h1>
      <p className="text-base text-gray-600 dark:text-gray-300">
        Start building features by adding routes, components, and data fetching logic.
      </p>
    </main>
  );
}
`;

async function main() {
  const projectRoot = path.resolve(__dirname, "..");
  const archiveRoot = path.join(projectRoot, "template-archive");
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const archiveDestination = path.join(archiveRoot, timestamp);

  await fsp.mkdir(archiveDestination, { recursive: true });

  const movedItems = [];

  for (const relativeItemPath of TEMPLATE_PATHS) {
    const source = path.join(projectRoot, relativeItemPath);

    if (!fs.existsSync(source)) {
      continue;
    }

    const destination = path.join(archiveDestination, relativeItemPath);
    await fsp.mkdir(path.dirname(destination), { recursive: true });
    await fsp.rename(source, destination);
    movedItems.push(relativeItemPath);
  }

  const pagePath = path.join(projectRoot, "src/app/page.tsx");
  if (!fs.existsSync(pagePath)) {
    await fsp.mkdir(path.dirname(pagePath), { recursive: true });
    await fsp.writeFile(pagePath, PLACEHOLDER_PAGE, "utf8");
  }

  if (movedItems.length === 0) {
    console.log("No template files were moved. The project already looks reset.");
    return;
  }

  console.log("Moved template files to:", path.relative(projectRoot, archiveDestination));
  movedItems.forEach((item) => console.log(` - ${item}`));
  console.log("");
  console.log(
    "A placeholder home page has been generated in src/app/page.tsx. Customize it to get started.",
  );
}

main().catch((error) => {
  console.error("Failed to reset template:", error);
  process.exitCode = 1;
});
