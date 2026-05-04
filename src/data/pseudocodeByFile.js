/**
 * Pseudocode lines per file — same order as segments in codeExamples.js / testExamples.js.
 * `role` matches highlight layers (null/other = no chip color).
 * Keys must match `file` strings on CodeExample.files exactly.
 */

/** @typedef {{ role: string|null, text: string }} PseudoLine */

/** @type {Record<string, PseudoLine[]>} */
const SV = {
  'BookingApiController.java': [
    { role: 'other', text: '@Transactional — körs kring hela metoden (tvärgående).' },
    {
      role: 'controller',
      text: 'NÄR PUT updateBooking(id, BookingRequest) anropas med roll ADMIN/USER:',
    },
    {
      role: 'controller',
      text: '→ LÄS Accept-header. OM JSON → gå in i try-block.',
    },
    {
      role: 'service',
      text:
        '→ HÄMTA befintlig bokning via id. VALIDERA tider. HÄMTA rum. SÖK konflikter (exkl. id). KASTA vid konflikt.',
    },
    {
      role: 'mapper',
      text: '→ ANROPA Conversion.mapBookingRequestToEntity(dto, existing, existing.getUser(), room).',
    },
    {
      role: 'service',
      text: '→ SPARA existing via repository.',
    },
    {
      role: 'mapper',
      text: '→ BYGG BookingResponse med Conversion.convertBookingToDto(saved).',
    },
    {
      role: 'controller',
      text: '→ RETURNERA HTTP 200 OK. VID kända fel: kasta vidare. (HTTP-lager)',
    },
    {
      role: 'other',
      text: '→ VID övrigt Exception: wrappa i RuntimeException (generiskt fel).',
    },
    {
      role: 'controller',
      text: '→ ANNARS: returnera 406 Not Acceptable om fel content-type.',
    },
  ],
  'Conversion.java': [
    {
      role: 'mapper',
      text:
        'mapBookingRequestToEntity(dto, entity, user, room):\n  → sätt user, room, startTime, endTime på entiteten.',
    },
  ],
  'BookingController.java': [
    {
      role: 'controller',
      text:
        'NÄR PUT updateBooking(id, request) med roll ADMIN/USER:\n  → returnera OK(bookingService.updateBooking(id, request)).',
    },
  ],
  'BookingService.java': [
    {
      role: 'service',
      text:
        'NÄR updateBooking(id, request):\n  → HÄMTA bokning. validateTimeRange. HÄMTA rum. SÖK konflikter (exkl. id). KASTA vid konflikt.',
    },
    {
      role: 'mapper',
      text: '→ bookingMapper.mapRequestToEntity(request, existing, existing.getUser(), room)',
    },
    {
      role: 'service',
      text: '→ SPARA existing via repository.',
    },
    {
      role: 'mapper',
      text: '→ returnera bookingMapper.toResponse(saved)',
    },
  ],
  'BookingMapper.java': [
    {
      role: 'mapper',
      text:
        'mapRequestToEntity(request, entity, user, room):\n  → kopiera tider, user och room från begäran till entiteten.',
    },
  ],
  'BookingApiControllerIntegrationTest.java': [
    {
      role: 'other',
      text: 'Integrationstestklass: använder en hel Spring-kontext och en riktig databas. Allt testas genom HTTP-anrop.',
    },
    {
      role: 'happy',
      text: 'När en giltig bokningsuppdatering skickas uppdaterar systemet bokningen och returnerar 200 OK med den uppdaterade datan.',
    },
    {
      role: 'bad',
      text: 'När en uppdatering görs för en bokning som inte finns returnerar systemet 404 Not Found.',
    },
    {
      role: 'edge',
      text: 'När starttiden är samma som sluttiden avvisar systemet begäran och returnerar 400 Bad Request.',
    },
    {
      role: 'other',
      text: 'Alla tester kräver att hela applikationen startar — långsamt och svårt att isolera fel.',
    },
  ],
  'BookingServiceTest.java': [
    {
      role: 'other',
      text: 'Enhetstest: använder mockar (fejkade beroenden) för att testa servicen isolerat utan databas eller Spring-kontext.',
    },
    {
      role: 'happy',
      text: 'När updateBooking anropas med giltiga värden returnerar servicen ett svar. Mockar verifierar att mapper och repository anropades korrekt.',
    },
    {
      role: 'bad',
      text: 'När bokningen inte finns kastar servicen ett ResourceNotFoundException. Inget sparas.',
    },
    {
      role: 'edge',
      text: 'När starttiden är samma som sluttiden kastar servicen ett IllegalArgumentException innan något sparas.',
    },
    {
      role: 'other',
      text: 'Varje test verifierar ett enda beteende — snabb feedback och felet pekar direkt på rätt lager.',
    },
  ],
}

/** @type {Record<string, PseudoLine[]>} */
const EN = {
  'BookingApiController.java': [
    { role: 'other', text: '@Transactional wraps the whole method (cross-cutting).' },
    {
      role: 'controller',
      text: 'WHEN PUT updateBooking(id, BookingRequest) is called with ADMIN/USER role:',
    },
    {
      role: 'controller',
      text: '→ READ Accept header. IF JSON → enter try block.',
    },
    {
      role: 'service',
      text:
        '→ LOAD existing booking by id. VALIDATE times. LOAD room. FIND conflicts (exclude id). THROW if conflict.',
    },
    {
      role: 'mapper',
      text: '→ CALL Conversion.mapBookingRequestToEntity(dto, existing, existing.getUser(), room).',
    },
    {
      role: 'service',
      text: '→ SAVE existing via repository.',
    },
    {
      role: 'mapper',
      text: '→ BUILD BookingResponse with Conversion.convertBookingToDto(saved).',
    },
    {
      role: 'controller',
      text: '→ RETURN HTTP 200 OK. FOR known errors: rethrow. (HTTP boundary)',
    },
    {
      role: 'other',
      text: '→ FOR other Exception: wrap in RuntimeException (generic failure).',
    },
    {
      role: 'controller',
      text: '→ ELSE: return 406 Not Acceptable if wrong content type.',
    },
  ],
  'Conversion.java': [
    {
      role: 'mapper',
      text:
        'mapBookingRequestToEntity(dto, entity, user, room):\n  → set user, room, startTime, endTime on the entity.',
    },
  ],
  'BookingController.java': [
    {
      role: 'controller',
      text:
        'WHEN PUT updateBooking(id, request) with ADMIN/USER role:\n  → return OK(bookingService.updateBooking(id, request)).',
    },
  ],
  'BookingService.java': [
    {
      role: 'service',
      text:
        'WHEN updateBooking(id, request):\n  → LOAD booking. validateTimeRange. LOAD room. FIND conflicts (exclude id). THROW if conflict.',
    },
    {
      role: 'mapper',
      text: '→ bookingMapper.mapRequestToEntity(request, existing, existing.getUser(), room)',
    },
    {
      role: 'service',
      text: '→ SAVE existing via repository.',
    },
    {
      role: 'mapper',
      text: '→ return bookingMapper.toResponse(saved)',
    },
  ],
  'BookingMapper.java': [
    {
      role: 'mapper',
      text:
        'mapRequestToEntity(request, entity, user, room):\n  → copy times, user, room from request onto entity.',
    },
  ],
  'BookingApiControllerIntegrationTest.java': [
    {
      role: 'other',
      text: 'Integration test class: uses a full Spring context and a real database. Everything is tested through HTTP calls.',
    },
    {
      role: 'happy',
      text: 'When a valid booking update request is sent, the system updates the booking and returns 200 OK with the updated data.',
    },
    {
      role: 'bad',
      text: 'When an update is attempted for a booking that does not exist, the system returns 404 Not Found.',
    },
    {
      role: 'edge',
      text: 'When the start time equals the end time, the system rejects the request and returns 400 Bad Request.',
    },
    {
      role: 'other',
      text: 'All tests require the full application to start — slow and hard to isolate failures.',
    },
  ],
  'BookingServiceTest.java': [
    {
      role: 'other',
      text: 'Unit test class: uses mocks (fake dependencies) to test the service in isolation without a database or Spring context.',
    },
    {
      role: 'happy',
      text: 'When updateBooking is called with valid values, the service returns a response. Mocks verify the mapper and repository were called correctly.',
    },
    {
      role: 'bad',
      text: 'When the booking does not exist, the service throws a ResourceNotFoundException. Nothing is saved.',
    },
    {
      role: 'edge',
      text: 'When the start time equals the end time, the service throws an IllegalArgumentException before anything is saved.',
    },
    {
      role: 'other',
      text: 'Each test verifies one single behavior — fast feedback and failures point directly to the broken layer.',
    },
  ],
}

/**
 * @param {'sv'|'en'} lang
 * @param {string} fileName — must match `CodeFile.file` in codeExamples or testExamples
 * @returns {PseudoLine[]}
 */
export function getPseudocodeLines(lang, fileName) {
  const table = lang === 'en' ? EN : SV
  const lines = table[fileName]
  return lines ?? [{ role: 'other', text: '—' }]
}
