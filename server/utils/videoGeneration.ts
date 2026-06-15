import axios from 'axios';

export const generateVideoWithRunway = async (
  prompt: string,
  style: string,
  duration: number
): Promise<any> => {
  try {
    const response = await axios.post(
      'https://api.runway.com/v1/video/generations',
      {
        prompt,
        style,
        duration,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.RUNWAYML_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      generationId: response.data.id,
      videoBuffer: Buffer.from(response.data.video_url),
    };
  } catch (error) {
    throw new Error(`Runway API error: ${error}`);
  }
};

export const generateVideoWithPika = async (
  prompt: string,
  style: string,
  duration: number
): Promise<any> => {
  try {
    const response = await axios.post(
      'https://api.pika.art/v1/video/generation',
      {
        prompt,
        settings: {
          style,
          duration: Math.min(duration, 10),
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PIKA_API_KEY}`,
        },
      }
    );

    return {
      generationId: response.data.id,
      videoBuffer: Buffer.from(response.data.video),
    };
  } catch (error) {
    throw new Error(`Pika API error: ${error}`);
  }
};

export const generateVideoWithSynthesia = async (
  prompt: string,
  style: string,
  duration: number
): Promise<any> => {
  try {
    const response = await axios.post(
      'https://api.synthesia.io/v1/videos',
      {
        scriptText: prompt,
        videoResolution: '1080',
        webhook: `${process.env.NEXT_PUBLIC_API_URL}/api/videos/webhook`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SYNTHESIA_API_KEY}`,
        },
      }
    );

    return {
      generationId: response.data.id,
      videoBuffer: Buffer.from(response.data.video),
    };
  } catch (error) {
    throw new Error(`Synthesia API error: ${error}`);
  }
};
