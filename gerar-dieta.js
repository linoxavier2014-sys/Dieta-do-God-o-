export default async function handler(req, res) {
  try {
    const { alimentos, objetivo } = req.body || {};

    const API_KEY = process.env.GROQ_API_KEY;

    const prompt = `
Você é um nutricionista esportivo profissional.

Monte uma refeição prática baseada nos alimentos disponíveis.

Alimentos: ${alimentos}
Objetivo: ${objetivo}

Regras:
- Use apenas os alimentos informados
- Informe quantidades em gramas
- Mostre macros totais
- Seja direto

Formato:

🍽 Refeição:
(lista com quantidades)

📊 Macros:
Proteína: Xg
Carboidrato: Xg
Gordura: Xg
Calorias: X kcal

⚡ Estratégia:
(explicação breve)
`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "llama3-70b-8192",
        temperature: 0.4,
        messages: [
          { role: "system", content: "Nutricionista esportivo direto e preciso." },
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: "Erro ao gerar dieta" });
  }
}