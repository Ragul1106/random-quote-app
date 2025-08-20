document.getElementById("new-quote").addEventListener("click", async () => {
  const loading = document.getElementById("loading");
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");

  loading.classList.remove("d-none");

  try {
    const response = await fetch("/api/quote");
    const data = await response.json();

    quoteText.textContent = data.quote;
    quoteAuthor.textContent = data.author;
  } catch (error) {
    alert("Error fetching quote. Please try again.");
  } finally {
    loading.classList.add("d-none");
  }
});
