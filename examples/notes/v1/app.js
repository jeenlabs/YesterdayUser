const saved = JSON.parse(localStorage.getItem('notes') || '[]')
const notes = saved
function render() {
  localStorage.setItem('notes', JSON.stringify(notes))
  document.querySelector('ul').replaceChildren(...notes.map(note => {
    const li = document.createElement('li')
    li.textContent = note
    return li
  }))
}
document.querySelector('button').onclick = () => {
  const input = document.querySelector('input')
  const text = input.value
  notes.push(text)
  input.value = ''
  render()
}
render()
document.body.dataset.ready = 'true'
