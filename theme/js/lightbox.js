/* Click a figure image to see it full size.

   Uses <dialog>.showModal(), which puts the image in the browser's top layer and dims
   the page behind it with ::backdrop. Esc to close, focus trapping and focus returning
   to the image afterwards all come free. With JS off the images stay inline as before,
   so nothing here is load-bearing. */
(function () {
  const body = document.querySelector(".article__body");
  if (!body) return;

  const images = body.querySelectorAll("img");
  if (!images.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  const full = document.createElement("img");
  dialog.append(full);
  document.body.append(dialog);

  function open(img) {
    full.src = img.currentSrc || img.src;
    full.alt = img.alt;
    dialog.showModal();
  }

  images.forEach(function (img) {
    /* An <img> is not focusable on its own, so give it a tab stop and a role before
       wiring the keyboard up - otherwise this is mouse-only. */
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.addEventListener("click", function () { open(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(img);
      }
    });
  });

  /* A click anywhere in the dialog dismisses it, the image included. */
  dialog.addEventListener("click", function () { dialog.close(); });
})();
