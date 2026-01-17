// services/audioService.ts

// IDs das vozes Brasileiras oficiais
const VOICE_ID_FEMALE = "RGymW84CSmfVugnA5tvA"; // Roberta
const VOICE_ID_MALE = "th5FCJmMnbjdtjRCPt3A";   // Thiago

export async function generateAudio(text: string, gender: 'male' | 'female'): Promise<string> {
  if (!text) return "";

  // CORREÇÃO: Pegando a chave corretamente das variáveis de ambiente
  const ELEVEN_API_KEY = import.meta.env.VITE_ELEVEN_API_KEY; 

  if (!ELEVEN_API_KEY) {
    throw new Error("Chave da ElevenLabs não configurada.");
  }

  const voiceId = gender === 'female' ? VOICE_ID_FEMALE : VOICE_ID_MALE;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": ELEVEN_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.8,
            style: 0.0,            
            use_speaker_boost: true
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      // Se der erro de "quota", é porque os créditos gratuitos acabaram
      throw new Error(errorData.detail?.message || "Erro na ElevenLabs");
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
    
  } catch (error) {
    console.error("Erro ao gerar áudio:", error);
    throw error;
  }
}