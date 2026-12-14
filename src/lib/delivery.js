export async function saveInbox(client, payload) {
  if (!client) throw new Error('Inbox unavailable')
  const { name, email, subject, message } = payload
  const { error } = await client.from('messages').insert([{
    name: name.trim(), email: email.trim(), subject: subject.trim(),
    message: message.trim(), is_read: false,
  }])
  if (error) throw error
  return true
}

export async function deliver(payload, send, save) {
  const [email, inbox] = await Promise.allSettled([
    Promise.resolve().then(() => send(payload)),
    Promise.resolve().then(() => save(payload)),
  ])
  const sent = email.value?.ok === true && email.value.simulated === false && Boolean(email.value.id)
  const saved = inbox.value === true
  return { sent, saved, accepted: sent || saved }
}
