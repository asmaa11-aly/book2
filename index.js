document.addEventListener("DOMContentLoaded", () => {
  const genreLinks = document.querySelectorAll(".genre");
  const cards = Array.from(document.querySelectorAll(".book-card"));

 
  cards.forEach((c, i) => {
    if (!c.dataset.id) c.dataset.id = String(i + 1);
  });

  function showCardsByIds(idArray) {
   
    cards.forEach(card => {
      card.style.display = ""; 
      card.style.opacity = "1";
      card.style.transform = "scale(1)";
    });

    // ثم نخفي غير المطلوب
    cards.forEach(card => {
      const id = String(card.dataset.id);
      if (!idArray.includes(id)) {
        
        card.style.opacity = "0";
        card.style.transform = "scale(0.96)";
        setTimeout(() => {
        
          if (!idArray.includes(String(card.dataset.id))) {
            card.style.display = "none";
          }
        }, 220);
      }
    });
  }

  function showCardsByGenre(selectedGenre) {
    cards.forEach(card => {
      const cardGenre = card.dataset.genre || "all";
      if (selectedGenre === "all" || cardGenre === selectedGenre) {
        card.style.display = "";
        card.getBoundingClientRect();
        card.style.opacity = "1";
        card.style.transform = "scale(1)";
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(0.96)";
    //     setTimeout(() => {
    //       if (!(selectedGenre === "all" || card.dataset.genre === selectedGenre)) {
    //         card.style.display = "none";
    //       }
    //     }, 220);
    //   }
  }});
  }

  genreLinks.forEach(link => {
    link.setAttribute("tabindex", "0");

    function activateAndFilter(e) {
      e && e.preventDefault && e.preventDefault();

   
      genreLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

     
      const showAttr = (link.dataset.show || "").trim();

      if (showAttr) {
      
        const ids = showAttr.split(",").map(s => s.trim()).filter(Boolean);
        if (ids.length) {
          showCardsByIds(ids);
          return;
        }
      }

      const selected = (link.dataset.genre || "all").toLowerCase();
      showCardsByGenre(selected);
    }

    link.addEventListener("click", activateAndFilter);

    link.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        activateAndFilter(ev);
      }
    });
  });

 
  const initial = document.querySelector(".genre.active");
  if (initial) initial.click();
  else {
    const allLink = document.querySelector('.genre[data-genre="all"]');
    if (allLink) allLink.click();
  }
});
