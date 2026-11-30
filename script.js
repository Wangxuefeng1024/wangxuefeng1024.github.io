const figureDialog = document.querySelector('dialog');
const largeFigure = figureDialog.querySelector('img');
const caption = figureDialog.querySelector('p');
for (const thumbnail of document.querySelectorAll('.thumb')) {
  thumbnail.addEventListener('click', () => {
    const image = thumbnail.querySelector('img');
    largeFigure.src = thumbnail.dataset.full || image.src;
    largeFigure.alt = image.alt;
    caption.textContent = thumbnail.dataset.caption;
    figureDialog.showModal();
  });
}
