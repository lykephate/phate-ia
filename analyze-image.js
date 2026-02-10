const fetch = require('node-fetch');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { image, description, mimeType } = JSON.parse(event.body);

    const content = [
      {
        type: 'image',
        source: {
          type: 'base64',
          media_type: mimeType,
          data: image
        }
      },
      {
        type: 'text',
        text: `${description ? `Contexto: "${description}"\n\n` : ''}Analiza esta comida y responde SOLO JSON (sin markdown):
{
  "name": "nombre del plato",
  "calories": número,
  "protein": número,
  "carbs": número,
  "fats": número,
  "rating": número 1-10,
  "suggestions": "sugerencias prácticas"
}

Objetivos: Cal 2300-2500, Prot 120-130g, Carbos 280-320g, Grasas 65-75g
Objetivo: Físico atlético Tchouaméni, antiinflamatorio, bajo azúcar`
      }
    ];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content }]
      })
    });

    const data = await response.json();
    let analysisText = data.content.find(c => c.type === 'text')?.text || '';
    analysisText = analysisText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const result = JSON.parse(analysisText);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(result)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error al analizar imagen' })
    };
  }
};
