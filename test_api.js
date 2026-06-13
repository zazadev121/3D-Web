fetch('https://6816213c32debfe95dbd88b6.mockapi.io/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    Name: 'Test',
    Email: 'test@example.com',
    Text: 'This is a test'
  })
})
.then(res => {
  console.log('Status:', res.status);
  return res.text();
})
.then(text => console.log('Response:', text))
.catch(err => console.error(err));
