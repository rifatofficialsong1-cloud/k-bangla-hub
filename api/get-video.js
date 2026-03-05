export default async function handler(req, res) {
    const { fileId } = req.query;
    const BOT_TOKEN = process.env.BOT_TOKEN; 

    if (!fileId) {
        return res.status(400).json({ error: "File ID missing" });
    }

    try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getFile?file_id=${fileId}`);
        const data = await response.json();

        if (data.ok) {
            const videoUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${data.result.file_path}`;
            res.status(200).json({ url: videoUrl });
        } else {
            res.status(404).json({ error: "Video not found on Telegram" });
        }
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
}
