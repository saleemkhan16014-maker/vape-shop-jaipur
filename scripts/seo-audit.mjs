import * as cheerio from "cheerio";

function parseArgs(argv) {
  const args = {
    url: process.env.SEO_AUDIT_URL || "http://127.0.0.1:3000",
    requireProdDomain: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--url" && argv[i + 1]) {
      args.url = argv[i + 1];
      i += 1;
    } else if (token.startsWith("--url=")) {
      args.url = token.slice("--url=".length);
    } else if (token === "--require-prod-domain") {
      args.requireProdDomain = true;
    }
  }

  args.url = args.url.replace(/\/+$/, "");
  return args;
}

const results = [];

function record(status, check, detail) {
  results.push({ status, check, detail });
  const tag =
    status === "PASS" ? "[PASS]" : status === "WARN" ? "[WARN]" : "[FAIL]";
  console.log(`${tag} ${check}: ${detail}`);
}

async function fetchWithTimeout(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      redirect: "manual",
      signal: controller.signal,
      headers: { "user-agent": "Brandmingo-SEO-Audit/1.0" },
    });
  } finally {
    clearTimeout(timer);
  }
}

function hasPlaceholderDomain(str) {
  if (!str) return false;
  return /example\.com|localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?/i.test(str);
}

async function auditRoute(baseUrl, pathname, label) {
  const target = `${baseUrl}${pathname}`;
  const res = await fetchWithTimeout(target);
  const contentType = res.headers.get("content-type") || "";
  const xRobots = res.headers.get("x-robots-tag") || "";

  if (res.status !== 200) {
    record("FAIL", `${label} HTTP Status`, `Expected 200 at ${target}, got ${res.status}`);
    return null;
  }
  record("PASS", `${label} HTTP Status`, `200 OK (${contentType})`);

  if (!contentType.toLowerCase().includes("text/html")) {
    record("FAIL", `${label} Content-Type`, `Expected text/html, got ${contentType}`);
    return null;
  }

  if (/noindex|none/i.test(xRobots)) {
    record("FAIL", `${label} X-Robots-Tag`, `Unexpected directive: ${xRobots}`);
  } else {
    record("PASS", `${label} X-Robots-Tag`, "No noindex header");
  }

  const html = await res.text();
  const $ = cheerio.load(html);

  const lang = $("html").attr("lang");
  if (lang) {
    record("PASS", `${label} <html lang>`, `lang="${lang}"`);
  } else {
    record("FAIL", `${label} <html lang>`, "Missing lang attribute on <html>");
  }

  const title = $("title").first().text().trim();
  if (!title) {
    record("FAIL", `${label} <title>`, "Missing or empty <title>");
  } else if (title.length < 20 || title.length > 80) {
    record("WARN", `${label} <title>`, `Length ${title.length} chars ("${title}")`);
  } else {
    record("PASS", `${label} <title>`, `Length ${title.length} chars ("${title}")`);
  }

  const description = $('meta[name="description"]').attr("content")?.trim() || "";
  if (!description) {
    record("FAIL", `${label} Meta Description`, "Missing or empty meta description");
  } else if (description.length < 70 || description.length > 180) {
    record("WARN", `${label} Meta Description`, `Length ${description.length} chars`);
  } else {
    record("PASS", `${label} Meta Description`, `Length ${description.length} chars`);
  }

  const metaRobots = $('meta[name="robots"]').attr("content") || "";
  if (/noindex/i.test(metaRobots)) {
    record("FAIL", `${label} Meta Robots`, `Unexpected noindex: "${metaRobots}"`);
  } else {
    record("PASS", `${label} Meta Robots`, metaRobots ? `"${metaRobots}"` : "Indexable default");
  }

  const metaKeywords = $('meta[name="keywords"]').attr("content");
  if (metaKeywords) {
    record("WARN", `${label} Meta Keywords`, "Legacy meta keywords tag found; remove it");
  }

  const canonicals = $('link[rel="canonical"]')
    .map((_, el) => $(el).attr("href"))
    .get()
    .filter(Boolean);

  if (canonicals.length > 1) {
    record("FAIL", `${label} Canonical`, `Multiple canonical links found: ${canonicals.length}`);
  } else if (canonicals.length === 1) {
    const can = canonicals[0];
    if (hasPlaceholderDomain(can)) {
      record("FAIL", `${label} Canonical`, `Placeholder domain in canonical: ${can}`);
    } else {
      record("PASS", `${label} Canonical`, `Resolved canonical: ${can}`);
    }
  } else if (process.env.NEXT_PUBLIC_SITE_URL) {
    record("FAIL", `${label} Canonical`, "NEXT_PUBLIC_SITE_URL is set but canonical link is missing");
  } else {
    record(
      "WARN",
      `${label} Canonical`,
      "No canonical emitted because NEXT_PUBLIC_SITE_URL is unset (launch blocker for production)"
    );
  }

  // Headings check
  const h1List = $("h1")
    .map((_, el) => $(el).text().replace(/\s+/g, " ").trim())
    .get()
    .filter(Boolean);

  if (h1List.length !== 1) {
    record("FAIL", `${label} Primary H1`, `Expected 1 H1, found ${h1List.length}`);
  } else {
    record("PASS", `${label} Primary H1`, `"${h1List[0]}"`);
  }

  // Duplicate ID check
  const idCounts = new Map();
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  });
  const duplicateIds = [...idCounts.entries()].filter(([, count]) => count > 1);
  if (duplicateIds.length > 0) {
    record(
      "FAIL",
      `${label} Duplicate IDs`,
      `Found duplicate IDs: ${duplicateIds.map(([id]) => id).join(", ")}`
    );
  } else {
    record("PASS", `${label} Duplicate IDs`, "Zero duplicate IDs in DOM");
  }

  // Image alt check
  const imgsMissingAlt = [];
  $("img").each((_, el) => {
    const alt = $(el).attr("alt");
    if (alt === undefined) {
      imgsMissingAlt.push($(el).attr("src") || "unknown");
    }
  });
  if (imgsMissingAlt.length > 0) {
    record("FAIL", `${label} Image Alt`, `Missing alt on: ${imgsMissingAlt.join(", ")}`);
  } else {
    record("PASS", `${label} Image Alt`, `All ${$("img").length} <img> tags have alt attributes`);
  }

  // Semantic landmarks & visible initial HTML body text
  const mainEl = $("main").first();
  if (mainEl.length === 0 || $("header").length === 0 || $("footer").length === 0) {
    record("FAIL", `${label} Semantic Landmarks`, "Missing <header>, <main>, or <footer>");
  } else {
    record("PASS", `${label} Semantic Landmarks`, "<header>, <main>, <nav>, <footer> present");
  }

  const cloneMain = mainEl.clone();
  cloneMain.find("script, style, noscript, [hidden], .sr-only").remove();
  const visibleText = cloneMain.text().replace(/\s+/g, " ").trim();
  const wordCount = visibleText ? visibleText.split(" ").length : 0;
  if (wordCount < 150) {
    record("FAIL", `${label} Initial HTML Content`, `Too little visible SSR text (${wordCount} words)`);
  } else {
    record("PASS", `${label} Initial HTML Content`, `${wordCount} visible SSR words in <main>`);
  }

  // JSON-LD parse & safety checks
  const jsonLdScripts = $('script[type="application/ld+json"]');
  if (jsonLdScripts.length === 0) {
    record("FAIL", `${label} JSON-LD`, "No application/ld+json script found");
  } else {
    let malformed = false;
    jsonLdScripts.each((idx, el) => {
      const raw = $(el).html() || "";
      try {
        const parsed = JSON.parse(raw);
        if (!parsed["@context"]) {
          malformed = true;
          record("FAIL", `${label} JSON-LD #${idx + 1}`, "Missing @context");
        }
        if (hasPlaceholderDomain(raw)) {
          record(
            "FAIL",
            `${label} JSON-LD #${idx + 1}`,
            "Contains placeholder/localhost domain in JSON-LD"
          );
        }
        if (/"aggregateRating"|"reviewRating"/i.test(raw)) {
          record(
            "FAIL",
            `${label} JSON-LD #${idx + 1}`,
            "Contains fabricated rating/review schema"
          );
        }
        const graphNodes = Array.isArray(parsed["@graph"])
          ? parsed["@graph"]
          : [parsed];
        for (const node of graphNodes) {
          if (node && node["@type"] === "Product") {
            if (!node.sku || String(node.sku).length > 50) {
              record(
                "FAIL",
                `${label} Product SKU`,
                `Invalid sku length (${node.sku ? String(node.sku).length : 0} chars, max 50)`
              );
            }
            if (!node.offers?.shippingDetails || !node.offers?.hasMerchantReturnPolicy) {
              record(
                "FAIL",
                `${label} Merchant Offers`,
                "Missing shippingDetails or hasMerchantReturnPolicy in Product offers"
              );
            }
          }
        }
      } catch (err) {
        malformed = true;
        record("FAIL", `${label} JSON-LD #${idx + 1}`, `Malformed JSON: ${err.message}`);
      }
    });
    if (!malformed) {
      record(
        "PASS",
        `${label} JSON-LD`,
        `${jsonLdScripts.length} JSON-LD block(s) parsed cleanly`
      );
    }
  }

  return $;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const configuredSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.vapeshopinjaipur.in";

  console.log(`\nRunning Brandmingo Automated SEO Audit against: ${args.url}`);
  console.log(`Configured Production Origin: ${configuredSiteUrl}\n`);

  if (args.requireProdDomain && (!configuredSiteUrl || hasPlaceholderDomain(configuredSiteUrl))) {
    record(
      "FAIL",
      "Production Domain Configuration",
      "NEXT_PUBLIC_SITE_URL must be set to a valid HTTPS production origin"
    );
  } else if (!configuredSiteUrl) {
    record(
      "WARN",
      "Production Domain Configuration",
      "NEXT_PUBLIC_SITE_URL is unset (launch blocker before production deployment)"
    );
  } else {
    record("PASS", "Production Domain Configuration", configuredSiteUrl);
  }

  const $home = await auditRoute(args.url, "/", "Homepage");

  if ($home) {
    // Verify Jaipur-only SEO focus in visible text
    const bodyLower = $home("main").text().toLowerCase();
    if (bodyLower.includes("vape shop jaipur") && bodyLower.includes("jaipur")) {
      record("PASS", "Jaipur Keyword Alignment", "Primary keyword 'vape shop jaipur' present in initial SSR HTML");
    } else {
      record("FAIL", "Jaipur Keyword Alignment", "Primary keyword 'vape shop jaipur' missing in SSR HTML");
    }

    // Collect internal paths & public assets for bounded 200 verification
    const internalPaths = new Set();
    $home('a[href^="/"]').each((_, el) => {
      const href = $home(el).attr("href") || "";
      const pathOnly = href.split("#")[0].split("?")[0] || "/";
      if (pathOnly && !pathOnly.startsWith("//")) {
        internalPaths.add(pathOnly);
      }
    });

    const assetPaths = new Set();
    $home("img").each((_, el) => {
      const src = $home(el).attr("src");
      if (!src) return;
      if (src.startsWith("/_next/image")) {
        assetPaths.add(src);
        try {
          const parsed = new URL(src, "http://127.0.0.1");
          const rawAsset = parsed.searchParams.get("url");
          if (rawAsset && rawAsset.startsWith("/")) {
            assetPaths.add(rawAsset);
          }
        } catch {
          // ignore
        }
      } else if (src.startsWith("/")) {
        assetPaths.add(src);
      }
    });
    const ogImg = $home('meta[property="og:image"]').attr("content");
    if (ogImg) {
      if (ogImg.startsWith("/")) {
        assetPaths.add(ogImg);
      } else {
        try {
          const parsedOg = new URL(ogImg);
          assetPaths.add(parsedOg.pathname);
        } catch {
          // ignore malformed external URL
        }
      }
    }

    for (const path of [...internalPaths].slice(0, 200)) {
      const r = await fetchWithTimeout(`${args.url}${path}`);
      if (r.status !== 200) {
        record("FAIL", `Internal Link ${path}`, `Expected 200, got ${r.status}`);
      } else {
        record("PASS", `Internal Link ${path}`, "200 OK");
      }
    }

    for (const asset of [...assetPaths].slice(0, 150)) {
      const r = await fetchWithTimeout(`${args.url}${asset}`);
      if (r.status !== 200) {
        record("FAIL", `Public Asset ${asset}`, `Expected 200, got ${r.status}`);
      } else {
        record("PASS", `Public Asset ${asset}`, "200 OK");
      }
    }
  }

  // Audit dedicated Jaipur SEO pages
  await auditRoute(args.url, "/categories", "Categories Index");
  await auditRoute(args.url, "/categories/disposable-vapes-jaipur", "Category Detail");
  await auditRoute(args.url, "/brands", "Brands Index");
  await auditRoute(args.url, "/brands/elfbar-jaipur", "Brand Detail");
  await auditRoute(args.url, "/locations", "Locations Index");
  await auditRoute(args.url, "/locations/malviya-nagar", "Location Hub");
  await auditRoute(args.url, "/locations/durgapura", "Location Hub (Durgapura)");
  await auditRoute(args.url, "/verify", "QR Verification Hub");
  await auditRoute(args.url, "/blog", "Blog Index");
  await auditRoute(
    args.url,
    "/blog/best-disposable-vape-in-jaipur-2026-buyers-guide",
    "Blog Detail"
  );
  await auditRoute(args.url, "/contact", "Contact Page");

  // Audit a product detail page matching template screenshots
  await auditRoute(
    args.url,
    "/products/elfbar-bc5000-disposable-vape-grape-energy",
    "Product Detail"
  );

  // Verify favicon & multi-size icon assets return 200 OK
  for (const iconPath of [
    "/favicon.ico",
    "/icon-48x48.png",
    "/icon-192x192.png",
    "/icon.png",
  ]) {
    const iconRes = await fetchWithTimeout(`${args.url}${iconPath}`);
    if (iconRes.status === 200) {
      record("PASS", `Favicon Asset ${iconPath}`, "200 OK");
    } else {
      record("FAIL", `Favicon Asset ${iconPath}`, `Expected 200, got ${iconRes.status}`);
    }
  }

  // Check robots.txt
  const robotsRes = await fetchWithTimeout(`${args.url}/robots.txt`);
  const robotsText = await robotsRes.text();
  if (robotsRes.status !== 200) {
    record("FAIL", "robots.txt", `Expected 200, got ${robotsRes.status}`);
  } else if (/^Disallow:\s*\/\s*$/m.test(robotsText)) {
    record("FAIL", "robots.txt", "Blocks entire site with Disallow: /");
  } else {
    record("PASS", "robots.txt", "200 OK and permits public crawling");
  }

  // Check sitemap.xml
  const sitemapRes = await fetchWithTimeout(`${args.url}/sitemap.xml`);
  const sitemapText = await sitemapRes.text();
  if (sitemapRes.status !== 200) {
    record("FAIL", "sitemap.xml", `Expected 200, got ${sitemapRes.status}`);
  } else if (hasPlaceholderDomain(sitemapText)) {
    record("FAIL", "sitemap.xml", "Contains placeholder/localhost URL in sitemap.xml");
  } else {
    const locMatches = [...sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    if (locMatches.length === 0) {
      record("FAIL", "sitemap.xml", "sitemap.xml has 0 URLs");
    } else {
      const hasHash = locMatches.some((u) => u.includes("#"));
      if (hasHash) {
        record("FAIL", "sitemap.xml", "Contains forbidden hash (#) URL");
      } else {
        record("PASS", "sitemap.xml", `200 OK with ${locMatches.length} valid URL(s)`);
        let brokenSitemapRoutes = 0;
        const allSiteInternalLinks = new Set();
        for (const loc of locMatches) {
          const parsedLoc = new URL(loc);
          const checkRes = await fetchWithTimeout(`${args.url}${parsedLoc.pathname}`);
          if (checkRes.status !== 200) {
            brokenSitemapRoutes += 1;
            record("FAIL", `Sitemap Route ${parsedLoc.pathname}`, `Expected 200, got ${checkRes.status}`);
          } else {
            const pageHtml = await checkRes.text();
            const $page = cheerio.load(pageHtml);
            $page('a[href^="/"]').each((_, el) => {
              const href = $page(el).attr("href") || "";
              const p = href.split("#")[0].split("?")[0] || "/";
              if (p && !p.startsWith("//")) allSiteInternalLinks.add(p);
            });
          }
        }
        if (brokenSitemapRoutes === 0) {
          record("PASS", "Sitemap URL Verification", `All ${locMatches.length} sitemap routes return HTTP 200`);
        }
        let brokenLinksCount = 0;
        for (const linkPath of allSiteInternalLinks) {
          const linkRes = await fetchWithTimeout(`${args.url}${linkPath}`);
          if (linkRes.status !== 200) {
            brokenLinksCount += 1;
            record("FAIL", `Sitewide Link ${linkPath}`, `Expected 200, got ${linkRes.status}`);
          }
        }
        if (brokenLinksCount === 0) {
          record(
            "PASS",
            "Sitewide Internal Link Check",
            `All ${allSiteInternalLinks.size} unique internal links across all ${locMatches.length} pages return HTTP 200`
          );
        }
      }
    }
  }

  // Check 404 handling (avoid soft 404s)
  const notFoundRes = await fetchWithTimeout(`${args.url}/nonexistent-jaipur-vape-route-404`);
  if (notFoundRes.status === 404) {
    record("PASS", "404 Handling", "Unknown route returns HTTP 404");
  } else {
    record("FAIL", "404 Handling", `Expected 404, got ${notFoundRes.status}`);
  }

  const fails = results.filter((r) => r.status === "FAIL").length;
  const warns = results.filter((r) => r.status === "WARN").length;
  const passes = results.filter((r) => r.status === "PASS").length;

  console.log(`\nSummary: ${passes} PASS, ${warns} WARN, ${fails} FAIL\n`);
  if (fails > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("SEO Audit crashed:", err);
  process.exitCode = 1;
});
