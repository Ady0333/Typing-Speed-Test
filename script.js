const quotes = [
      "Programming is like building a multilingual puzzle.",
      "The best way to get started is to quit talking and begin doing.",
      "JavaScript makes web pages alive and interactive.",
      "Stay hungry, stay foolish."
    ];

    let startTime, endTime, selectedQuote;

    function startTest() {
      // Pick a random quote
      selectedQuote = quotes[Math.floor(Math.random() * quotes.length)];
      document.getElementById("quote").innerText = selectedQuote;

      // Enable typing
      const input = document.getElementById("input");
      input.disabled = false;
      input.value = "";
      input.focus();

      // Start timer
      startTime = new Date().getTime();
      document.getElementById("result").innerText = "";

      // Listen for typing completion
      input.addEventListener("input", checkInput);
    }

    function checkInput() {
      const input = document.getElementById("input").value;
      if (input === selectedQuote) {
        endTime = new Date().getTime();
        const timeTaken = (endTime - startTime) / 1000; // in seconds
        const words = selectedQuote.split(" ").length;
        const speed = Math.round((words / timeTaken) * 60);
        document.getElementById("result").innerText = `🎉 Done! Speed: ${speed} WPM`;
        document.getElementById("input").disabled = true;
      }
    }