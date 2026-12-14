export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  const bot_token = body.bot_token || body.botToken || body.token;
  const channel_id = body.channel_id || body.channelId || body.chat_id;

  if (!bot_token || !channel_id) {
    return res.status(400).json({ error: 'Bot Token और Channel ID दोनों ज़रूरी हैं' });
  }

  try {
    const cleanToken = String(bot_token).trim().replace(/^bot/i, '');
    const cleanChannelId = String(channel_id).trim();

    const chatRes = await fetch(`https://api.telegram.org/bot${cleanToken}/getChat?chat_id=${encodeURIComponent(cleanChannelId)}`);
    const chatData = await chatRes.json();

    if (!chatData.ok) {
      return res.status(400).json({
        error: `Telegram Error (${chatData.error_code}): ${chatData.description}`,
        telegram_raw: chatData
      });
    }

    const chat = chatData.result;
    let dp_url = 'https://i.ibb.co/1J2HgYpQ/IMG-20261103-094934-226.jpg';

    if (chat.photo && chat.photo.big_file_id) {
      const fileRes = await fetch(`https://api.telegram.org/bot${cleanToken}/getFile?file_id=${chat.photo.big_file_id}`);
      const fileData = await fileRes.json();

      if (fileData.ok && fileData.result.file_path) {
        const tgFileUrl = `https://api.telegram.org/file/bot${cleanToken}/${fileData.result.file_path}`;
        const imgRes = await fetch(tgFileUrl);

        if (imgRes.ok) {
          const imgBuffer = await imgRes.arrayBuffer();
          const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/$/, '');
          const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
          const fileName = `dp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.jpg`;

          let savedToStorage = false;

          if (supabaseUrl && supabaseKey) {
            const uploadRes = await fetch(
              `${supabaseUrl}/storage/v1/object/channel-dps/${fileName}`,
              {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${supabaseKey}`,
                  'Content-Type': 'image/jpeg',
                  'x-upsert': 'true'
                },
                body: imgBuffer
              }
            );

            if (uploadRes.ok) {
              dp_url = `${supabaseUrl}/storage/v1/object/public/channel-dps/${fileName}`;
              savedToStorage = true;
            }
          }

          if (!savedToStorage) {
            const base64String = Buffer.from(imgBuffer).toString('base64');
            dp_url = `data:image/jpeg;base64,${base64String}`;
          }
        }
      }
    }

    return res.status(200).json({
      success: true,
      title: chat.title || 'Official Channel',
      username: chat.username ? `@${chat.username}` : 'Private Channel',
      dp_url
    });
  } catch (err) {
    return res.status(500).json({ error: 'Telegram सर्वर से कनेक्ट नहीं हो पाया: ' + err.message });
  }
}
