document.addEventListener("DOMContentLoaded", () => {
  const amount = document.getElementById("amount");
  const generateButton = document.getElementById("generate");
  const copyAllButton = document.getElementById("copyAll");
  const clearButton = document.getElementById("clear");
  const results = document.getElementById("results");

  const types = [
    { name: "SK API KEY", prefix: "sk-" },
    { name: "VVVVV API KEY", prefix: "vvvvv-" },
    { name: "HGH API KEY", prefix: "hgh--api-key-" },
    { name: "WN API KEY", prefix: "wn----api-key--" }
  ];

  let generatedKeys = [];

  function randomPart(length = 32) {
    const alphabet =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);

    return Array.from(bytes, byte => alphabet[byte % alphabet.length]).join("");
  }

  function generateKey(prefix) {
    return prefix + randomPart(40);
  }

  function renderResults() {
    results.innerHTML = "";

    if (generatedKeys.length === 0) {
      results.innerHTML =
        '<div class="empty">Здесь появятся сгенерированные ключи.</div>';
      return;
    }

    generatedKeys.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "result-card";

      const top = document.createElement("div");
      top.className = "result-top";

      const type = document.createElement("span");
      type.className = "result-type";
      type.textContent = item.type;

      const copyButton = document.createElement("button");
      copyButton.className = "copy-button";
      copyButton.textContent = "Копировать";

      copyButton.addEventListener("click", async () => {
        await copyText(item.key, copyButton);
      });

      const key = document.createElement("code");
      key.className = "key-value";
      key.textContent = item.key;

      top.append(type, copyButton);
      card.append(top, key);
      results.appendChild(card);
    });
  }

  async function copyText(text, button) {
    try {
      await navigator.clipboard.writeText(text);
      const previousText = button.textContent;
      button.textContent = "Скопировано!";
      setTimeout(() => {
        button.textContent = previousText;
      }, 1500);
    } catch (error) {
      button.textContent = "Не удалось";
    }
  }

  generateButton.addEventListener("click", () => {
    const count = Number(amount.value);

    generatedKeys = [];

    for (let i = 0; i < count; i++) {
      types.forEach(type => {
        generatedKeys.push({
          type: type.name,
          key: generateKey(type.prefix)
        });
      });
    }

    renderResults();
  });

  copyAllButton.addEventListener("click", async () => {
    if (generatedKeys.length === 0) return;

    const allKeys = generatedKeys
      .map(item => item.key)
      .join("\n");

    await copyText(allKeys, copyAllButton);
  });

  clearButton.addEventListener("click", () => {
    generatedKeys = [];
    renderResults();
  });

  renderResults();
});
