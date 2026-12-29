
let recorder;
let chunks = [];
let microphone;

async function startRecording() {
  try {
    microphone = await navigator.mediaDevices
      .getUserMedia({ audio: true });

    chunks = [];
    recorder = new MediaRecorder(microphone);

    recorder.ondataavailable = event => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    recorder.onstop = () => {
      const voice = new Blob(chunks, {
        type: recorder.mimeType
      });

      const player = document.getElementById("voicePlayer");
      player.src = URL.createObjectURL(voice);
      player.hidden = false;

      microphone.getTracks().forEach(track => track.stop());
      document.getElementById("recordStatus").textContent =
        "Recording ready!";
    };

    recorder.start();
    document.getElementById("recordStatus").textContent =
      "Recording your voice...";

  } catch (error) {
    document.getElementById("recordStatus").textContent =
      "Microphone access denied.";
  }
}

function stopRecording() {
  if (recorder && recorder.state === "recording") {
    recorder.stop();
  }
}
