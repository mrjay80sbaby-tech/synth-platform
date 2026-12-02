"use client";
import { useState, useEffect } from "react";
import { supabase } from "./lib/supabaseClient";

export default function Home() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [mode, setMode] = useState("text");
  const [prompt, setPrompt] = useState("a lighthouse at dusk");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signIn() {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: "https://synth-platform-two.vercel.app/" },
    });
    if (!error) setSent(true);
  }

  async function generate() {
    setLoading(true);
    setError(null);
    setResult(null);
    const fn = { text: "synth-generate-text", image: "synth-generate-image", audio: "synth-generate-audio" }[mode];
    const { data, error } = await supabase.functions.invoke(fn, { body: { prompt } });
    if (error) setError(error.message || String(error));
    else setResult(data);
    setLoading(false);
  }

  if (!session) {
    return (
      <div style={{ maxWidth: 360, margin: "80px auto", padding: 24 }}>
        <h1>DreamForge</h1>
        {sent ? (
          <p>Check your email for a login link.</p>
        ) : (
          <>
            <input
              style={{ width: "100%", padding: 10, marginBottom: 10 }}
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={signIn} style={{ width: "100%", padding: 10 }}>Sign in</button>
          </>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: 40 }}>
      <h1>DreamForge</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["text", "image", "audio"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1,
              padding: 10,
              background: mode === m ? "#333" : "#1a1a1a",
              color: "#fff",
              border: "1px solid #333",
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <textarea
        style={{ width: "100%", minHeight: 70, padding: 10 }}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={generate} disabled={loading} style={{ marginTop: 10, padding: "10px 20px" }}>
        {loading ? "generating..." : "generate"}
      </button>

      {error && <p style={{ color: "#E85D9E" }}>{error}</p>}
      {result?.text && <p style={{ marginTop: 20, whiteSpace: "pre-wrap" }}>{result.text}</p>}
      {result?.url && mode === "image" && (
        <img src={result.url} alt={prompt} style={{ marginTop: 20, maxWidth: "100%" }} />
      )}
      {result?.url && mode === "audio" && (
        <audio controls src={result.url} style={{ marginTop: 20, width: "100%" }} />
      )}
    </div>
  );
}
