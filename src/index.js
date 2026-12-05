export default {
  async scheduled(event, env, ctx) { 
    const url =
      "https://api.github.com/repos/mwakidenis1/mwakidenis1/actions/workflows/main.yml/dispatches";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        "User-Agent": "Cloudflare-Worker-Dispatcher",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ref: "main" }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`GitHub dispatch failed (${response.status}): ${errorText}`);
    } else {
      console.log("Dispatched Auto commit workflow on main");
    }
  },
};
