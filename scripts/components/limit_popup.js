export function showLimitPopup() {
  const limitPopup = document.querySelector('.limit-overlay')
  limitPopup.style.display = 'flex'
  document.querySelector('.okay-button').addEventListener('click', () => {
    limitPopup.style.display = 'none'
  })
}
