// Generated modules carry a gzip blob in base64; this returns the raw buffer.
export async function unpack(DATA) {
  const s = atob(DATA), bytes = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
