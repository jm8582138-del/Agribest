
import {
  Injectable,
  BadGatewayException,
  ServiceUnavailableException,
  GatewayTimeoutException,
} from '@nestjs/common';

interface OllamaResponse {
  model: string;
  response: string;
  done: boolean;
  total_duration?: number;
  eval_duration?: number;
}

@Injectable()
export class OllamaService {
  private readonly ollamaUrl =
    process.env.OLLAMA_URL || 'http://localhost:11434';

  private readonly model =
    process.env.OLLAMA_MODEL || 'llama3.2:3b';

  async generarRespuesta(prompt: string): Promise<string> {
    if (!prompt || !prompt.trim()) {
      throw new BadGatewayException(
        'Debes proporcionar una pregunta para la inteligencia artificial.',
      );
    }

    try {
      const respuesta = await fetch(
        `${this.ollamaUrl}/api/generate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(120000),
          body: JSON.stringify({
            model: this.model,
            prompt: `
Eres AgriBest, un asistente especializado en agricultura.

INSTRUCCIONES:
- Responde siempre en español.
- Sé claro, directo y profesional.
- Utiliza información agrícola práctica.
- Organiza las respuestas con títulos y listas cuando sea necesario.
- Evita explicaciones demasiado extensas.
- No inventes datos de parcelas ni diagnósticos.
- Si falta información, solicita los datos necesarios.

CONSULTA:
${prompt}
            `.trim(),

            // Mantener el modelo cargado en memoria
            keep_alive: '10m',

            // Optimización de generación
            stream: false,

            options: {
              temperature: 0.3,
              top_p: 0.9,
              num_predict: 220,
              num_ctx: 2048,
            },
          }),
        },
      );

      if (!respuesta.ok) {
        throw new BadGatewayException(
          `Ollama respondió con el estado HTTP ${respuesta.status}.`,
        );
      }

      const resultado =
        (await respuesta.json()) as OllamaResponse;

      if (!resultado.response?.trim()) {
        throw new BadGatewayException(
          'Ollama no generó una respuesta.',
        );
      }

      return resultado.response.trim();

    } catch (error) {
      if (
        error instanceof BadGatewayException ||
        error instanceof GatewayTimeoutException
      ) {
        throw error;
      }

      if (
        error instanceof Error &&
        error.name === 'TimeoutError'
      ) {
        throw new GatewayTimeoutException(
          'AgriBest IA tardó demasiado en responder. Intenta nuevamente.',
        );
      }

      console.error('Error de Ollama:', error);

      throw new ServiceUnavailableException(
        'No se pudo conectar con Ollama. Verifica que esté ejecutándose en tu computadora.',
      );
    }
  }
}
