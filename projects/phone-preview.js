const phoneScreen = document.querySelector('.phone-preview__screen');

if (phoneScreen) {
  let drag = null;

  phoneScreen.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || !event.isPrimary || event.button !== 0) return;

    drag = {
      id: event.pointerId,
      startY: event.clientY,
      scrollTop: phoneScreen.scrollTop,
    };
    phoneScreen.setPointerCapture(event.pointerId);
  });

  phoneScreen.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;

    phoneScreen.classList.add('is-dragging');
    phoneScreen.scrollTop = drag.scrollTop + drag.startY - event.clientY;
  });

  function stopDragging(event) {
    if (drag?.id !== event.pointerId) return;

    drag = null;
    phoneScreen.classList.remove('is-dragging');
  }

  phoneScreen.addEventListener('pointerup', stopDragging);
  phoneScreen.addEventListener('pointercancel', stopDragging);
  phoneScreen.addEventListener('lostpointercapture', stopDragging);
}
