"use client";

export default function RedHerrings() {
  return (
    <>
      <div
        className="hidden-message"
        style={{ position: "absolute", left: "-9999px", top: "-9999px" }}
      >
        JARVIS-OVERRIDE-404
      </div>

      <div
        aria-label="This is not the code you seek"
        style={{ display: "none" }}
      />

      <div
        data-secret="not-the-real-secret"
        data-code="WRONG-PATH"
        style={{ display: "none" }}
      />
    </>
  );
}
