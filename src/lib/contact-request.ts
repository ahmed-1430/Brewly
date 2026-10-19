// Bound streamed bytes even when Content-Length is absent or inaccurate.
export async function readContactJson(request: Request, maxBytes = 16000): Promise<
  { data: unknown; status?: never } | { data?: never; status: 400 | 413 | 415 }
> {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return { status: 415 };
  }
  if (Number(request.headers.get('content-length')) > maxBytes) return { status: 413 };
  if (!request.body) return { status: 400 };
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return { status: 413 };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return { data: JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) as unknown };
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
}
