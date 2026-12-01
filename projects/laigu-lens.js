const detailScreen = document.querySelector('.lens-phone__screen');

if (detailScreen) {
  let drag = null;

  detailScreen.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || !event.isPrimary || event.button !== 0) return;

    drag = {
      id: event.pointerId,
      startY: event.clientY,
      scrollTop: detailScreen.scrollTop,
    };
    detailScreen.setPointerCapture(event.pointerId);
  });

  detailScreen.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;

    detailScreen.classList.add('is-dragging');
    detailScreen.scrollTop = drag.scrollTop + drag.startY - event.clientY;
  });

  function stopDragging(event) {
    if (drag?.id !== event.pointerId) return;

    drag = null;
    detailScreen.classList.remove('is-dragging');
  }

  detailScreen.addEventListener('pointerup', stopDragging);
  detailScreen.addEventListener('pointercancel', stopDragging);
  detailScreen.addEventListener('lostpointercapture', stopDragging);
}
