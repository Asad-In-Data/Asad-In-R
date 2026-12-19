(() => {
  "use strict";

  const data = window.roboticsPortfolio || {};
  const projectList = document.querySelector("#project-list");

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function addDetail(list, label, value) {
    if (!value) return;
    const row = make("div", "project-detail");
    row.append(make("dt", "mono", label), make("dd", "", value));
    list.append(row);
  }

  function addLink(parent, href, label) {
    if (!href) return;
    const link = make("a", "text-link", `${label} ↗`);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    parent.append(link);
  }

  function makePhotoFigure(photo, index) {
    if (!photo || !photo.src || !photo.alt) return null;
    const figure = make("figure", "project-figure");
    const image = make("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";
    figure.append(image);
    if (photo.caption) {
      const caption = make("figcaption");
      caption.append(make("span", "mono", `FIG. ${String(index + 1).padStart(2, "0")}`));
      caption.append(document.createTextNode(` ${photo.caption}`));
      figure.append(caption);
    }
    return figure;
  }

  function renderProjects(projects) {
    if (!projectList || !Array.isArray(projects)) return;
    projects.forEach((project, index) => {
      const article = make("article", "project");
      const heading = make("div", "project-heading");
      heading.append(
        make("p", "eyebrow mono", `PROJECT / ${String(index + 1).padStart(2, "0")}`),
        make("h3", "", project.title)
      );
      article.append(heading);

      if (Array.isArray(project.photos) && project.photos.length) {
        const gallery = make("div", "project-gallery");
        project.photos.forEach((photo, photoIndex) => {
          const figure = makePhotoFigure(photo, photoIndex);
          if (figure) gallery.append(figure);
        });
        if (gallery.childElementCount) article.append(gallery);
      }

      const details = make("dl", "project-details");
      addDetail(details, "Problem", project.problem);
      addDetail(details, "My role", project.role);
      addDetail(details, "Hardware", project.hardware);
      addDetail(details, "Method", project.method);
      addDetail(details, "Result", project.result);
      if (details.childElementCount) article.append(details);

      const links = make("div", "project-links");
      addLink(links, project.videoUrl, "Video");
      addLink(links, project.codeUrl, "Code");
      if (links.childElementCount) article.append(links);
      projectList.append(article);
    });
  }

  function renderRobotPhotos(photos) {
    const section = document.querySelector("#robot-photos");
    const list = document.querySelector("#robot-photo-list");
    if (!section || !list || !Array.isArray(photos)) return;
    photos.forEach((photo, index) => {
      const figure = makePhotoFigure(photo, index);
      if (figure) list.append(figure);
    });
    if (list.childElementCount) section.hidden = false;
  }

  function renderVideos(videos) {
    const section = document.querySelector("#videos");
    const list = document.querySelector("#video-list");
    if (!section || !list || !Array.isArray(videos) || !videos.length) return;

    videos.forEach((video) => {
      if (!video || (!video.src && !video.youtubeId) || !video.title) return;
      const article = make("article", "video-item");
      if (video.src) {
        const player = make("video", "video-frame video-player");
        player.controls = true;
        player.preload = "none";
        player.playsInline = true;
        player.setAttribute("aria-label", video.title);
        if (video.poster) player.poster = video.poster;
        const source = make("source");
        source.src = video.src;
        source.type = "video/mp4";
        player.append(source, document.createTextNode("Your browser does not support embedded video."));
        article.append(player);
      } else {
        const frame = make("iframe", "video-frame");
        frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}`;
        frame.title = video.title;
        frame.loading = "lazy";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.allowFullscreen = true;
        article.append(frame);
      }
      article.append(make("h3", "", video.title));
      if (video.caption) article.append(make("p", "", video.caption));
      list.append(article);
    });
    if (list.childElementCount) section.hidden = false;
  }

  function renderRecognition(competitions, awards) {
    const section = document.querySelector("#recognition");
    const list = document.querySelector("#recognition-list");
    if (!section || !list) return;
    const entries = [
      ...(Array.isArray(competitions) ? competitions.map((item) => ({ ...item, type: "Competition" })) : []),
      ...(Array.isArray(awards) ? awards.map((item) => ({ ...item, type: "Award" })) : [])
    ].filter((item) => item && item.name);
    if (!entries.length) return;

    entries.forEach((item, index) => {
      const entry = make("li", `timeline-entry recognition-${item.type.toLowerCase()}`);
      const copy = make("div", "timeline-copy");
      if (item.year) copy.append(make("p", "entry-date mono", item.year));
      copy.append(make("p", "eyebrow", `${item.type} / ${String(index + 1).padStart(2, "0")}`));
      copy.append(make("h3", "", item.name));
      if (item.position) copy.append(make("p", "recognition-result", item.position));
      if (item.description) copy.append(make("p", "", item.description));
      if (item.organization) copy.append(make("p", "", item.organization));
      entry.append(copy);
      const photos = Array.isArray(item.photos)
        ? item.photos
        : item.certificate && item.certificate.src && item.certificate.alt
          ? [item.certificate]
          : [];
      if (photos.length) {
        const media = make("div", "recognition-media");
        photos.forEach((photo) => {
          if (!photo || !photo.src || !photo.alt) return;
          const figure = make("figure", "certificate");
          const image = make("img");
          image.src = photo.src;
          image.alt = photo.alt;
          image.loading = "lazy";
          image.decoding = "async";
          figure.append(image);
          if (photo.caption) figure.append(make("figcaption", "", photo.caption));
          media.append(figure);
        });
        if (media.childElementCount) entry.append(media);
      }
      list.append(entry);
    });
    if (list.childElementCount) section.hidden = false;
  }

  renderProjects(data.projects);
  renderRobotPhotos(data.robotPhotos);
  renderVideos(data.videos);
  renderRecognition(data.competitions, data.awards);
})();
