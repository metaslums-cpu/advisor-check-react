import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Is the 'advisor' real?</h1>
      <p>Investment scammers use model photos. Check the face before you trust the pitch.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Genuine advisors can be verified through official registers.</small></p>
    </main>
  );
}
