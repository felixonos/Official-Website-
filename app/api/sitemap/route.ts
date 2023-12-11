import { NextResponse } from "next/server";
import fs from "fs";

const urls = [
  "https://devwebsite.penaid.co",
  "https://devwebsite.penaid.co/pensioners",
  "https://devwebsite.penaid.co/students",
  "https://devwebsite.penaid.co/about",
  "https://devwebsite.penaid.co/faq",
];

const currentDate = new Date().toISOString();

const generateSitemap = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${urls
        .map(
          (url) => `<url>
          <loc>${url}</loc>
          <lastmod>${currentDate}</lastmod>
        </url>`
        )
        .join("\n")}
    </urlset>`;

  fs.writeFileSync("public/sitemap.xml", xml);
  return xml;
};

export async function GET(request: Request) {
  return NextResponse.json(generateSitemap());
}
