// ===== Add to app.js (anywhere above your render functions) =====
function productImg(item, size = 56) {
  const found = (!item.img && typeof findProductImage === "function")
    ? findProductImage(item.name) : null;
  const src   = item.img   || (found && found.img)   || "";
  const emoji = item.emoji || (found && found.emoji) || "🛒";
  if (!src) return `<span class="p-img p-fallback" style="--s:${size}px">${emoji}</span>`;
  return `<img class="p-img" src="${src}" alt="${item.name}" loading="lazy"
            width="${size}" height="${size}" data-emoji="${emoji}" style="--s:${size}px">`;
}

// If a picture file is missing/misspelt, show the emoji instead of a broken icon.
document.addEventListener("error", (e) => {
  const el = e.target;
  if (el.classList && el.classList.contains("p-img")) {
    const span = document.createElement("span");
    span.className = "p-img p-fallback";
    span.style.cssText = el.style.cssText;
    span.textContent = el.dataset.emoji || "🛒";
    el.replaceWith(span);
  }
}, true);

/* HOW TO USE - inside your existing render code, add the picture before the name:

   Quick counter tile:
     `<button class="quick-item" data-id="${item.id}">
        ${productImg(item, 64)}
        <span>${item.name}</span>
        <small>₹${item.price}</small>
      </button>`

   Stock row:
     `<div class="stock-row">
        ${productImg(item, 48)}
        <div>...</div>
      </div>`

   Bill line:
     `<div class="bill-line">${productImg(item, 36)} ${item.name} x ${qty}</div>`
*/
