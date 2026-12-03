// masque les images quand ya pas dimage
document.querySelectorAll('.card img').forEach((img) => {
  const remove = () => img.remove();

  if (img.complete && img.naturalWidth === 0) {
    remove();
  } else {
    img.addEventListener('error', remove);
  }
});
