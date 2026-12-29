let recorder;
let chunks = [];
let microphone;

async function startRecording() {
  const status = document.getElementById("recordStatus");
  const enhance = document.getElementById("enhanceStatus");

  try {
    if (recorder && recorder.state === "recording") return;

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

      status.textContent = "Recording ready!";
      enhance.textContent = "Voice ready! Click Enhance Voice.";
    };

    recorder.start();
    status.textContent = "Recording...";
    enhance.textContent = "Recording in progress...";

  } catch (error) {
    status.textContent = "Error: " + error.message;
  }
}

function stopRecording() {
  if (recorder && recorder.state === "recording") {
    recorder.stop();
  }
}
