uploadBtn.addEventListener('click', async () => {
  const file = fileInput.files[0]
  const caption = captionInput.value

  if (!file) {
    alert("Select image")
    return
  }

  const fileName = Date.now() + "-" + file.name

  // Upload file
  const { error: uploadError } = await supabase
    .storage
    .from('posts')
    .upload(fileName, file)

  if (uploadError) {
    alert(uploadError.message)
    return
  }

  // Get correct public URL
  const { data } = supabase
    .storage
    .from('posts')
    .getPublicUrl(fileName)

  const imageUrl = data.publicUrl

  // DEBUG (important)
 console.log('IMAGE URL:', imageUrl)   // https://prmdhhambkosxykodimb.supabase.co/storage/v1/object/public/image/ChatGPT%20Image%20Feb%2019,%202026,%2003_50_50%20PM.png
                                      
  // Insert into table
  const { error: insertError } = await supabase
    .from('posts')
    .insert([
      { image_url: imageUrl, caption: caption }
    ])

  if (insertError) {
    alert(insertError.message)
    return
  }

  alert("Uploaded successfully!")
  loadPosts()
})