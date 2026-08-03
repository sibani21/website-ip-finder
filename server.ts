import express from "express";
import path from "path";
import http from "http";
import https from "https";
import dns from "dns";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to clean domain input
function cleanDomainInput(input: string): string {
  let cleaned = input.trim();
  // Remove protocol
  cleaned = cleaned.replace(/^https?:\/\//i, "");
  // Remove trailing slashes and paths
  cleaned = cleaned.split("/")[0];
  // Remove query params or ports
  cleaned = cleaned.split("?")[0].split(":")[0];
  return cleaned.toLowerCase();
}

// Helper for HTTP ping latency
function pingWebsite(hostname: string): Promise<{ alive: boolean; latencyMs: number; statusCode?: number }> {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const req = https.get(`https://${hostname}`, { timeout: 3000, headers: { 'User-Agent': 'Website-IP-Finder-Agent/1.0' } }, (res) => {
      const latencyMs = Date.now() - startTime;
      resolve({ alive: true, latencyMs, statusCode: res.statusCode });
    });

    req.on("error", () => {
      // Fallback to http
      const httpReq = http.get(`http://${hostname}`, { timeout: 3000 }, (res) => {
        const latencyMs = Date.now() - startTime;
        resolve({ alive: true, latencyMs, statusCode: res.statusCode });
      });
      httpReq.on("error", () => {
        resolve({ alive: false, latencyMs: Date.now() - startTime });
      });
      httpReq.setTimeout(3000, () => {
        httpReq.destroy();
        resolve({ alive: false, latencyMs: 3000 });
      });
    });

    req.setTimeout(3000, () => {
      req.destroy();
      resolve({ alive: false, latencyMs: 3000 });
    });
  });
}

// DoH Fallback for DNS records using Cloudflare DoH
async function fetchDoH(domain: string, type: string) {
  try {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`, {
      headers: { accept: "application/dns-json" },
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.Answer) return [];
    return data.Answer.map((a: any) => a.data);
  } catch (err) {
    return [];
  }
}

// Detect hosting provider from ASN / Org / ISP
function detectHostingProvider(isp: string, org: string, asName: string): { name: string; category: string; badgeColor: string } {
  const combined = `${isp} ${org} ${asName}`.toLowerCase();

  if (combined.includes("cloudflare")) return { name: "Cloudflare", category: "CDN / Cloud Security", badgeColor: "amber" };
  if (combined.includes("amazon") || combined.includes("aws") || combined.includes("ec2")) return { name: "Amazon AWS", category: "Cloud Infrastructure", badgeColor: "orange" };
  if (combined.includes("google") || combined.includes("gcp")) return { name: "Google Cloud Platform", category: "Cloud Infrastructure", badgeColor: "blue" };
  if (combined.includes("microsoft") || combined.includes("azure")) return { name: "Microsoft Azure", category: "Cloud Infrastructure", badgeColor: "cyan" };
  if (combined.includes("digitalocean") || combined.includes("digital ocean")) return { name: "DigitalOcean", category: "Cloud Hosting", badgeColor: "blue" };
  if (combined.includes("hetzner")) return { name: "Hetzner Online", category: "Dedicated & Cloud Hosting", badgeColor: "red" };
  if (combined.includes("ovh")) return { name: "OVHcloud", category: "Global Cloud Hosting", badgeColor: "indigo" };
  if (combined.includes("linode") || combined.includes("akamai")) return { name: "Akamai / Linode", category: "Cloud Computing", badgeColor: "emerald" };
  if (combined.includes("vercel")) return { name: "Vercel", category: "Frontend Cloud Platform", badgeColor: "zinc" };
  if (combined.includes("netlify")) return { name: "Netlify", category: "Frontend Web Hosting", badgeColor: "teal" };
  if (combined.includes("fastly")) return { name: "Fastly", category: "Edge Cloud / CDN", badgeColor: "rose" };
  if (combined.includes("github")) return { name: "GitHub Pages", category: "Code & Web Hosting", badgeColor: "purple" };
  if (combined.includes("hostinger")) return { name: "Hostinger", category: "Web Hosting", badgeColor: "violet" };
  if (combined.includes("godaddy")) return { name: "GoDaddy", category: "Domain & Web Hosting", badgeColor: "green" };
  if (combined.includes("namecheap")) return { name: "Namecheap", category: "Web Hosting & Domains", badgeColor: "amber" };
  if (combined.includes("bluehost")) return { name: "Bluehost", category: "Web Hosting", badgeColor: "blue" };
  if (combined.includes("squarespace")) return { name: "Squarespace", category: "Website Builder & Host", badgeColor: "zinc" };
  if (combined.includes("wix")) return { name: "Wix.com", category: "Website Builder & Host", badgeColor: "sky" };

  if (org || isp) {
    return { name: org || isp, category: "Independent ISP / Hosting", badgeColor: "cyan" };
  }

  return { name: "Unknown Provider", category: "Unclassified Host", badgeColor: "slate" };
}

// RDAP / WHOIS lookup
async function fetchWhoisData(domain: string) {
  try {
    // Attempt RDAP lookup first
    const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: { accept: "application/rdap+json, application/json" },
      signal: AbortSignal.timeout(4000),
    });

    if (rdapRes.ok) {
      const rdap = await rdapRes.json();

      let registrar = "N/A";
      let registrarUrl = "";
      if (rdap.entities) {
        for (const entity of rdap.entities) {
          if (entity.roles && entity.roles.includes("registrar")) {
            if (entity.vcardArray && entity.vcardArray[1]) {
              const fn = entity.vcardArray[1].find((item: any) => item[0] === "fn");
              if (fn) registrar = fn[3];
            }
            if (entity.publicIds) {
              registrar = entity.publicIds[0]?.identifier || registrar;
            }
          }
        }
      }

      let createdDate = "N/A";
      let updatedDate = "N/A";
      let expirationDate = "N/A";

      if (rdap.events) {
        for (const ev of rdap.events) {
          if (ev.eventAction === "registration") createdDate = ev.eventDate;
          if (ev.eventAction === "last changed" || ev.eventAction === "last update") updatedDate = ev.eventDate;
          if (ev.eventAction === "expiration") expirationDate = ev.eventDate;
        }
      }

      const status = rdap.status || [];
      const nameServers = rdap.nameservers ? rdap.nameservers.map((ns: any) => ns.ldhName || ns.unicodeName) : [];

      return {
        domainName: rdap.ldhName || domain,
        registrar: registrar !== "N/A" ? registrar : (rdap.port43 || "ICANN Registered"),
        registrationDate: createdDate,
        expirationDate: expirationDate,
        updatedDate: updatedDate,
        status: status.length > 0 ? status : ["active"],
        nameServers: nameServers,
        registrarUrl: registrarUrl,
        rawSource: "RDAP (Registration Data Access Protocol)",
      };
    }
  } catch (err) {
    // Fallback to secondary RDAP / WHOIS API
  }

  try {
    const backupRes = await fetch(`https://whois.freeapi.app/api/v1/whois?domain=${encodeURIComponent(domain)}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (backupRes.ok) {
      const data = await backupRes.json();
      if (data && data.data) {
        const w = data.data;
        return {
          domainName: w.domain_name || domain,
          registrar: w.registrar || "Unknown Registrar",
          registrationDate: w.created_date || w.creation_date || "N/A",
          expirationDate: w.expiration_date || w.expiry_date || "N/A",
          updatedDate: w.updated_date || "N/A",
          status: Array.isArray(w.status) ? w.status : [w.status || "active"],
          nameServers: Array.isArray(w.name_servers) ? w.name_servers : [],
          registrarUrl: w.registrar_url || "",
          rawSource: "WHOIS Registry Query",
        };
      }
    }
  } catch (err) {
    // Ignore fallback failure
  }

  return {
    domainName: domain,
    registrar: "Registrar Data Protected / Unavailable",
    registrationDate: "N/A",
    expirationDate: "N/A",
    updatedDate: "N/A",
    status: ["clientTransferProhibited"],
    nameServers: [],
    registrarUrl: "",
    rawSource: "Public Registry Restricted",
  };
}

// API endpoint for website lookup
app.get("/api/lookup", async (req, res) => {
  const rawInput = req.query.domain as string;
  if (!rawInput) {
    return res.status(400).json({ error: "Domain name or URL is required." });
  }

  const domain = cleanDomainInput(rawInput);
  if (!domain || domain.length < 3 || !domain.includes(".")) {
    return res.status(400).json({ error: "Please enter a valid website URL or domain name (e.g. google.com)." });
  }

  try {
    const resolver = new dns.promises.Resolver();
    resolver.setServers(["8.8.8.8", "1.1.1.1"]); // Use reliable Google/Cloudflare resolvers

    // Parallel queries
    const [aResult, aaaaResult, cnameResult, mxResult, nsResult, txtResult, pingResult] = await Promise.allSettled([
      resolver.resolve4(domain),
      resolver.resolve6(domain),
      resolver.resolveCname(domain),
      resolver.resolveMx(domain),
      resolver.resolveNs(domain),
      resolver.resolveTxt(domain),
      pingWebsite(domain),
    ]);

    // Format DNS records
    let aRecords: string[] = aResult.status === "fulfilled" ? aResult.value : [];
    let aaaaRecords: string[] = aaaaResult.status === "fulfilled" ? aaaaResult.value : [];
    let cnameRecords: string[] = cnameResult.status === "fulfilled" ? cnameResult.value : [];
    let mxRecords: { priority: number; exchange: string }[] = mxResult.status === "fulfilled" ? mxResult.value : [];
    let nsRecords: string[] = nsResult.status === "fulfilled" ? nsResult.value : [];
    let txtRecords: string[] = txtResult.status === "fulfilled" ? txtResult.value.map((arr) => arr.join(" ")) : [];

    // Fallbacks if node resolution missed A/AAAA
    if (aRecords.length === 0) {
      const dohA = await fetchDoH(domain, "A");
      if (dohA.length > 0) aRecords = dohA;
    }
    if (aaaaRecords.length === 0) {
      const dohAAAA = await fetchDoH(domain, "AAAA");
      if (dohAAAA.length > 0) aaaaRecords = dohAAAA;
    }
    if (nsRecords.length === 0) {
      const dohNS = await fetchDoH(domain, "NS");
      if (dohNS.length > 0) nsRecords = dohNS;
    }
    if (mxRecords.length === 0) {
      const dohMX = await fetchDoH(domain, "MX");
      if (dohMX.length > 0) {
        mxRecords = dohMX.map((item: string) => {
          const parts = item.split(" ");
          return { priority: parseInt(parts[0], 10) || 10, exchange: parts[1] || item };
        });
      }
    }

    const primaryIp = aRecords[0] || aaaaRecords[0] || null;

    if (!primaryIp) {
      return res.status(404).json({
        error: `Could not resolve IP address for domain '${domain}'. Please check if the domain exists and is online.`,
      });
    }

    // Geolocation & ISP query for primary IP
    let geoData = {
      ip: primaryIp,
      country: "Unknown",
      countryCode: "",
      regionName: "Unknown",
      city: "Unknown",
      zip: "",
      lat: 0,
      lon: 0,
      timezone: "UTC",
      isp: "Unknown ISP",
      org: "Unknown Org",
      as: "",
      asname: "",
      hosting: false,
    };

    try {
      const geoRes = await fetch(`http://ip-api.com/json/${primaryIp}?fields=status,message,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,asname,hosting,query`, {
        signal: AbortSignal.timeout(3500),
      });
      if (geoRes.ok) {
        const geoJson = await geoRes.json();
        if (geoJson.status === "success") {
          geoData = {
            ip: primaryIp,
            country: geoJson.country || "Unknown",
            countryCode: geoJson.countryCode || "",
            regionName: geoJson.regionName || "Unknown",
            city: geoJson.city || "Unknown",
            zip: geoJson.zip || "",
            lat: geoJson.lat || 0,
            lon: geoJson.lon || 0,
            timezone: geoJson.timezone || "UTC",
            isp: geoJson.isp || "Unknown ISP",
            org: geoJson.org || "Unknown Org",
            as: geoJson.as || "",
            asname: geoJson.asname || "",
            hosting: geoJson.hosting || false,
          };
        }
      }
    } catch (geoErr) {
      console.warn("Geo IP fetch failed:", geoErr);
    }

    // Reverse DNS hostname
    let reverseDns = "";
    try {
      const hostnames = await dns.promises.reverse(primaryIp);
      if (hostnames && hostnames.length > 0) {
        reverseDns = hostnames[0];
      }
    } catch (e) {
      // reverse lookup soft error
    }

    // Hosting provider detection
    const hostingProvider = detectHostingProvider(geoData.isp, geoData.org, geoData.asname);

    // WHOIS / RDAP lookup
    const whoisInfo = await fetchWhoisData(domain);

    const ping = pingResult.status === "fulfilled" ? pingResult.value : { alive: false, latencyMs: 0 };

    return res.json({
      domain,
      primaryIp,
      ipv4: aRecords,
      ipv6: aaaaRecords,
      reverseDns,
      ping: {
        alive: ping.alive,
        latencyMs: ping.latencyMs,
        statusCode: ping.statusCode || null,
      },
      dnsRecords: {
        A: aRecords,
        AAAA: aaaaRecords,
        CNAME: cnameRecords,
        MX: mxRecords,
        NS: nsRecords,
        TXT: txtRecords,
      },
      geolocation: {
        ip: primaryIp,
        country: geoData.country,
        countryCode: geoData.countryCode,
        region: geoData.regionName,
        city: geoData.city,
        zip: geoData.zip,
        latitude: geoData.lat,
        longitude: geoData.lon,
        timezone: geoData.timezone,
      },
      isp: {
        name: geoData.isp,
        organization: geoData.org,
        asn: geoData.as,
        asName: geoData.asname,
        isHosting: geoData.hosting,
      },
      hostingProvider,
      whois: whoisInfo,
      searchedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Lookup error:", error);
    return res.status(500).json({
      error: error.message || "An error occurred while fetching network details for this domain.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Website IP Finder server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
