const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const bookingForm = document.querySelector("#booking-form");
const formNote = document.querySelector("#form-note");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open menu" : "Close menu";
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Open menu";
    navigation.classList.remove("is-open");
  }
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const details = new FormData(bookingForm);
    const message = [
      `Hello, my name is ${details.get("name")}.`,
      `Email: ${details.get("email")}.`,
      `I'm reaching out about: ${details.get("inquiry")}.`,
      "",
      details.get("message"),
    ].join("\n");
    const smsLink = document.createElement("a");
    smsLink.href = `sms:+13174395839?body=${encodeURIComponent(message)}`;
    smsLink.click();

    formNote.textContent = "Your SMS app should open with your enquiry ready. If it doesn’t, call +1 317 439 5839 or +1 313 782 3379.";
    formNote.setAttribute("role", "status");
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

// Producer works: turn links to known players into embeds; others stay as link cards.
const toEmbed = (href) => {
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  if (host === "youtube.com" || host === "music.youtube.com") {
    const id = url.searchParams.get("v");
    if (id) return { kind: "video", src: `https://www.youtube-nocookie.com/embed/${id}` };
  }
  if (host === "youtu.be" && parts[0]) {
    return { kind: "video", src: `https://www.youtube-nocookie.com/embed/${parts[0]}` };
  }
  if (host === "open.spotify.com") {
    const i = parts.findIndex((p) => ["track", "album", "playlist", "artist"].includes(p));
    if (i >= 0 && parts[i + 1]) {
      const tall = parts[i] !== "track";
      return { kind: tall ? "audio-tall" : "audio", src: `https://open.spotify.com/embed/${parts[i]}/${parts[i + 1]}` };
    }
  }
  if (host === "soundcloud.com" && parts.length >= 2) {
    const params = new URLSearchParams({ url: url.href, color: "#d6ad63", visual: "false", show_comments: "false" });
    return { kind: parts[1] === "sets" ? "audio-tall" : "audio", src: `https://w.soundcloud.com/player/?${params}` };
  }
  if (host === "audiomack.com" && parts.length >= 3 && ["song", "album", "playlist"].includes(parts[1])) {
    return { kind: "audio-tall", src: `https://audiomack.com/embed/${parts[1]}/${parts[0]}/${parts.slice(2).join("/")}` };
  }
  return null;
};

document.querySelectorAll(".works-list a[data-embed]").forEach((link) => {
  const embed = toEmbed(link.href);
  const item = link.closest("li");
  if (!embed || !item) return;
  const frame = document.createElement("iframe");
  frame.src = embed.src;
  frame.title = `${link.textContent.trim()} — player`;
  frame.loading = "lazy";
  frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  item.classList.add("work-embed", `work-${embed.kind}`);
  item.prepend(frame);
});

// Preselect the enquiry type from ?inquiry=<key> (e.g. links from the producer page).
const inquiryKey = new URLSearchParams(window.location.search).get("inquiry");
if (inquiryKey) {
  const option = document.querySelector(`#inquiry option[data-key="${CSS.escape(inquiryKey)}"]`);
  if (option) option.selected = true;
}
