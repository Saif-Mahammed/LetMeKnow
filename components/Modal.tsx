"use client";
import { useRef, useState, type FormEvent } from "react";
import { addUserEmailToProduct } from "@/lib/actions";
export default function Modal({ productId }: { productId: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState(""),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      await addUserEmailToProduct(productId, email);
      setMessage("You’re subscribed to price tracking for this product.");
      setEmail("");
    } catch {
      setMessage(
        "We couldn’t start tracking right now. Please try again later.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="btn"
        type="button"
        onClick={() => {
          setMessage("");
          dialog.current?.showModal();
        }}
      >
        Track this product ↗
      </button>
      <dialog
        ref={dialog}
        className="lm-dialog"
        aria-labelledby="tracking-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="lm-dialog-top">
          <span>Keep it on your radar.</span>
          <button
            aria-label="Close tracking dialog"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <h2 id="tracking-title">
          A price worth
          <br />
          keeping an eye on.
        </h2>
        <p>Add your email to subscribe to tracking for this product.</p>
        <form onSubmit={submit}>
          <label htmlFor="tracking-email">Email address</label>
          <input
            id="tracking-email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
          <button type="submit" disabled={busy} className="btn">
            {busy ? "Starting tracking…" : "Start tracking ↗"}
          </button>
          <p role="status">{message}</p>
        </form>
      </dialog>
    </>
  );
}
