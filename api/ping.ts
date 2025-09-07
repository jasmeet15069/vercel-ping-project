export default async function handler(req, res) {
    const url = 'https://n8n-latest-y6ab.onrender.com/';
    
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            res.status(200).json({ success: true, data });
        } else {
            res.status(response.status).json({ success: false, message: 'Failed to ping the URL' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}