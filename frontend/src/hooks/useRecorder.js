import { useEffect, useRef, useState } from 'react';

export function useRecorder() {
  const [status, setStatus] = useState('idle');
  const [audioBlob, setAudioBlob] = useState(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);

  async function startRecording() {
    streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
    recorderRef.current = new MediaRecorder(streamRef.current);
    chunksRef.current = [];

    recorderRef.current.ondataavailable = (event) => chunksRef.current.push(event.data);
    recorderRef.current.onstop = () => {
      setAudioBlob(new Blob(chunksRef.current, { type: 'audio/webm' }));
      setStatus('completed');
    };

    recorderRef.current.start();
    setStatus('recording');
  }

  function stopRecording() {
    recorderRef.current?.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
  }

  useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);

  return { status, audioBlob, startRecording, stopRecording, setStatus };
}
