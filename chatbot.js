const send = document.getElementById('chatbot-send')
const input = document.getElementById('chatbot-input')
const response = document.getElementById('chatbot-response')

send.addEventListener('click', () => {
  const msg = input.value.toLowerCase()

  if (msg.includes("help")) {
    response.textContent = "Use email or Google to login."
  } else {
    response.textContent = "I don't understand yet."
  }

  input.value = ''
})