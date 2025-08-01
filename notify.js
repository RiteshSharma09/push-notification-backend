const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/', async (req, res) => {
  const { expoPushToken, title, body } = req.body;

  if (!expoPushToken || !title || !body) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const response = await axios.post('https://exp.host/--/api/v2/push/send', {
      to: expoPushToken,
      sound: 'default',
      title: title,
      body: body,
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    res.status(200).json({ success: true, response: response.data });
  } catch (error) {
    console.error('Notification Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to send notification' });
  }
});

module.exports = router;