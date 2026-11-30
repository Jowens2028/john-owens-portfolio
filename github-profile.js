(() => {
  const profileCard = document.querySelector("#github-profile");
  const status = document.querySelector("#github-status");
  if (!profileCard || !status) return;

  const loadProfile = async () => {
    profileCard.setAttribute("aria-busy", "true");
    status.textContent = "Loading my GitHub profile…";

    try {
      const response = await fetch("https://api.github.com/users/Jowens2028", {
        headers: { Accept: "application/vnd.github+json" },
      });

      if (!response.ok) {
        throw new Error(`GitHub returned status ${response.status}`);
      }

      const profile = await response.json();
      const avatar = document.createElement("img");
      avatar.className = "github-avatar";
      avatar.src = profile.avatar_url;
      avatar.alt = "";
      avatar.width = 72;
      avatar.height = 72;

      const details = document.createElement("div");
      details.className = "github-profile-details";

      const name = document.createElement("h3");
      name.textContent = profile.name || profile.login;

      const username = document.createElement("p");
      username.textContent = `@${profile.login}`;

      const bio = document.createElement("p");
      bio.textContent = profile.bio || "I’m using GitHub to practice and share my projects.";

      const repos = document.createElement("p");
      repos.className = "github-repos";
      repos.textContent = `${profile.public_repos} public repositories`;

      const link = document.createElement("a");
      link.className = "text-link";
      link.href = profile.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Visit my GitHub profile";

      details.append(name, username, bio, repos, link);
      profileCard.replaceChildren(avatar, details);
    } catch (error) {
      console.error("Could not load GitHub profile:", error);
      status.textContent = "I couldn’t load the GitHub profile right now. Please try again.";
      const retry = document.createElement("button");
      retry.className = "button button-outline";
      retry.type = "button";
      retry.textContent = "Try again";
      retry.addEventListener("click", loadProfile);
      profileCard.append(retry);
    } finally {
      profileCard.setAttribute("aria-busy", "false");
    }
  };

  loadProfile();
})();
