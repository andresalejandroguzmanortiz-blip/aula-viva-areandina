exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Método no permitido' }) };
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: 'Falta GEMINI_API_KEY en Netlify' }) };
    }

    const body = JSON.parse(event.body || '{}');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: body.contents || [],
        systemInstruction: body.systemInstruction || undefined
      })
    });

    const data = await res.text();
    return { statusCode: res.status, headers, body: data };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Error en la función proxy' }) };
  }
};
```[cite: 5]
* Haz clic en **Commit changes**.

### 2. Obtener tu clave de Gemini
* Abre **aistudio.google.com**, entra a **Get API key → Create API key** y copia la clave (no la pegues en GitHub).

### 3. Desplegar en Netlify y activar el proxy
* Abre una pestaña nueva en **app.netlify.com** e inicia sesión con GitHub.
* Elige **Add new site → Import an existing project → GitHub → aula-viva-areandina**[cite: 12].
* Deja el comando de *build* vacío y pulsa **Deploy site**.
* Ve a **Site configuration → Environment variables → Add a variable**, crea **`GEMINI_API_KEY`** con tu clave y guarda.
* Ve a **Deploys → Trigger deploy → Deploy site**.

### 4. Probar e instalar
* Abre tu enlace `[https://...netlify.app](https://...netlify.app)` desde PC o celular.
* Entra al **Modo B**, envía un mensaje y verifica que responda en vivo.
* En Android (Chrome) usa **Instalar aplicación**; en iPhone (Safari), **Compartir → Agregar a inicio**.

¿Ya creaste `netlify/functions/roleplay.js` en GitHub o pasas directo a Netlify?
