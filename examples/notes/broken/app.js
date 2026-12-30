const saved = JSON.parse(localStorage.getItem('notes') || '[]')
const notes = saved.items ?? saved.map(text => ({text:text.toLowerCase()}))
function render() {
  localStorage.setItem('notes', JSON.stringify({items:notes}))
  document.querySelector('ul').replaceChildren(...notes.map(note => {
    const li = document.createElement('li')
    li.textContent = note.text
    return li
  }))
}
document.querySelector('button').onclick = () => {
  const input = document.querySelector('input')
  const text = input.value
  notes.push({text})
  input.value = ''
  render()
}
render()
document.body.dataset.ready = 'true'
