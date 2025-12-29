<script>
  let messages = [];
  let input = "";
  let sessionId = null;
  let loading = false;

  async function sendMessage() {
    if (!input.trim()) return;

    messages = [...messages, { sender: "user", text: input }];
    loading = true;

    const res = await fetch("http://localhost:3001/chat/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input, sessionId })
    });

    const data = await res.json();
    sessionId = data.sessionId;

    messages = [...messages, { sender: "ai", text: data.reply }];
    input = "";
    loading = false;
  }
</script>

<div class="chat">
  {#each messages as msg}
    <div class={msg.sender}>{msg.text}</div>
  {/each}

  {#if loading}
    <div class="ai">Agent is typing...</div>
  {/if}

  <input bind:value={input} on:keydown={(e) => e.key === "Enter" && sendMessage()} />
  <button on:click={sendMessage} disabled={loading}>Send</button>
</div>

<style>
  .chat { max-width: 400px; margin: auto; }
  .user { text-align: right; }
  .ai { text-align: left; color: blue; }
</style>
