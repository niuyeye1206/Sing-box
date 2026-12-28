function main(config) {
  // 优选 IP 改这里，一个 IP 管全部
  const IP = "openai.com";
  for (const p of config.proxies) {
    if (p.name && (p.name.indexOf("CF反代") !== -1 ||
        (p.type === "vmess" && p.tls && p.port === 443))) {
      p.server = IP;
    }
  }
  return config;
}
