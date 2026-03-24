import { supabase } from './supabase.js'

document.getElementById('loginBtn').addEventListener('click', async () => {
  const email = document.getElementById('emailOrPhone').value
  const password = document.getElementById('password').value

  const { error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  })

  if (error) {
    alert(error.message)
  } else {
    window.location.href = 'feed.html'
  }
})

document.getElementById('googleLoginBtn').addEventListener('click', async () => {
  await supabase.auth.signInWithOAuth({
    provider: 'google'
  })
})