"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Send, Volume2, AlertCircle, Loader2, Mic } from "lucide-react";
import { voiceFormAssistant, type VoiceFormAssistantState } from '@/ai/flows/voice-form-assistant-flow';
import { useRouter } from 'next/navigation';
import { saveFormData } from '@/lib/storage';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTranslation } from "@/context/language-context";

export default function FormVoiceAssistant({ onCancel }: { onCancel: () => void }) {
  const router = useRouter();
  const { t } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [messages, setMessages] = useState<{ role: 'model' | 'user'; content: string }[]>([]);
  const [assistantState, setAssistantState] = useState<VoiceFormAssistantState | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initial call to start the conversation
    handleSendMessage();
  }, []);

  const handleSendMessage = async (userMsg?: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await voiceFormAssistant({
        userMessage: userMsg,
        state: assistantState
      });

      setMessages(prev => [
        ...(userMsg ? [...prev, { role: 'user' as const, content: userMsg }] : prev),
        { role: 'model' as const, content: result.response }
      ]);
      setAssistantState(result.updatedState);

      if (result.isFormComplete && result.finalFormData) {
        saveFormData(result.finalFormData);
        router.push('/registro/resumen');
      }
    } catch (err) {
      setError("Hubo un error al procesar tu respuesta. Por favor, inténtalo de nuevo.");
      console.error(err);
    } finally {
      setLoading(false);
      setTranscript('');
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Tu navegador no soporta el reconocimiento de voz nativo. Por favor, usa el dictado de tu teclado móvil.");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = 'es-ES';
    recognitionRef.current.interimResults = true;

    recognitionRef.current.onstart = () => setIsListening(true);
    recognitionRef.current.onresult = (event: any) => {
      const current = event.resultIndex;
      const transcriptValue = event.results[current][0].transcript;
      setTranscript(transcriptValue);
    };
    recognitionRef.current.onerror = (event: any) => {
      console.error(event);
      setIsListening(false);
    };
    recognitionRef.current.onend = () => setIsListening(false);

    recognitionRef.current.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transcript.trim()) {
      handleSendMessage(transcript.trim());
    }
  };

  return (
    <Card className="shadow-lg overflow-hidden border-accent/20">
      <CardHeader className="bg-accent text-accent-foreground">
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Smartphone className="w-6 h-6" /> {t('form_mobile_title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8 space-y-6">
        <Alert className="bg-primary/5 border-primary/20">
          <AlertCircle className="h-4 w-4 text-primary" />
          <AlertDescription className="text-xs">
            {t('features_2_text')}
          </AlertDescription>
        </Alert>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="h-[350px] overflow-y-auto space-y-4 p-4 bg-muted rounded-xl flex flex-col">
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`max-w-[85%] p-4 rounded-2xl text-base ${
                m.role === 'model' 
                  ? 'bg-white text-primary self-start border shadow-sm rounded-tl-none' 
                  : 'bg-primary text-primary-foreground self-end rounded-tr-none'
              }`}
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="bg-white p-4 rounded-2xl text-sm self-start border shadow-sm animate-pulse-subtle flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Procesando...
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="relative">
            <form onSubmit={handleInputSubmit}>
              <input
                type="text"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder={isListening ? "Escuchando..." : "Pulsa el micro de tu teclado..."}
                className={`w-full h-16 pl-14 pr-16 text-lg rounded-full border-2 bg-background focus:outline-none focus:ring-2 focus:ring-accent transition-all ${isListening ? 'border-accent ring-accent ring-2' : 'border-border'}`}
                disabled={loading}
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Button 
                  type="button"
                  variant="ghost" 
                  size="icon"
                  className={`w-10 h-10 rounded-full ${isListening ? 'text-accent' : 'text-muted-foreground'}`}
                  onClick={toggleListening}
                  disabled={loading}
                >
                  {isListening ? <Mic className="w-6 h-6 animate-pulse" /> : <Mic className="w-6 h-6" />}
                </Button>
              </div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Button 
                  type="submit"
                  size="icon"
                  className="w-10 h-10 rounded-full bg-accent hover:bg-accent/90"
                  disabled={loading || !transcript.trim()}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </form>
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="text-xs text-muted-foreground flex items-center gap-2 text-center">
              <Volume2 className="w-4 h-4" /> {t('privacy_text')}
            </p>
            <Button variant="outline" className="rounded-full px-8" onClick={onCancel}>
              {t('back_to_start')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
