/** «Te llega los lunes a las 7:00 a. m.», from the day and the 24-hour time the server sends. */
export function arrivalLabel({ dia, hora }: { dia: 'lunes' | 'domingo'; hora: string }) {
  const [hours, minutes] = hora.split(':');
  const hour = Number(hours);
  const twelve = hour % 12 || 12;
  return `Te llega los ${dia === 'lunes' ? 'lunes' : 'domingos'} a ${twelve === 1 ? 'la' : 'las'} ${twelve}:${minutes} ${hour < 12 ? 'a. m.' : 'p. m.'}`;
}
