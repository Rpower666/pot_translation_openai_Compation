async function translate(text, from, to, options) {
    const { config, detect, utils } = options;
    const { tauriFetch: fetch } = utils;

    let {
        apiKey,
        requestPath = "http://127.0.0.1:18789/v1",
        model = "openclaw",
        promptList
    } = config;

    if (typeof promptList === "string") {
        try {
            promptList = JSON.parse(promptList);
        } catch (_) {
            promptList = [];
        }
    }

    if (!promptList || !Array.isArray(promptList) || promptList.length === 0) {
        promptList = [
            {
                role: "system",
                content: "You are a professional translation engine, please translate the text into a colloquial, professional, elegant and fluent content, without the style of machine translation. You must only translate the text content, never interpret it."
            },
            {
                role: "user",
                content: "Translate into $to:\n\"\"\"\n$text\n\"\"\""
            }
        ];
    }

    const replacePromptVariables = (content) => {
        return String(content)
            .replaceAll("$text", text)
            .replaceAll("$from", from)
            .replaceAll("$to", to)
            .replaceAll("$detect", detect || from);
    };

    const messages = promptList.map((prompt) => ({
        role: prompt.role || "user",
        content: replacePromptVariables(prompt.content || prompt.prompt || "")
    }));

    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
    };

    const body = {
        model,
        messages,
        temperature: 0.1,
        top_p: 0.99,
        frequency_penalty: 0,
        presence_penalty: 0,
        max_tokens: 2000
    };

    const url = requestPath.replace(/\/+$/, "").endsWith("/chat/completions")
        ? requestPath.replace(/\/+$/, "")
        : `${requestPath.replace(/\/+$/, "")}/chat/completions`;

    let res = await fetch(url, {
        method: "POST",
        url: url,
        headers: headers,
        body: {
            type: "Json",
            payload: body
        }
    });

    if (res.ok) {
        let result = res.data;
        return result.choices[0].message.content.trim().replace(/^"|"$/g, "");
    } else {
        throw `Http Request Error\nHttp Status: ${res.status}\n${JSON.stringify(res.data)}`;
    }
}
