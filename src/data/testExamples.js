/**
 * Test code examples — before (integration only) vs after (unit + integration).
 * Segments use happy | bad | edge | other for test-type color coding.
 */

export const TEST_HIGHLIGHT_ROLES = ['happy', 'bad', 'edge']

/** @type {import('./codeExamples').CodeExample} */
export const beforeTestExample = {
  id: 'test-before',
  title: 'Before (integration tests only)',
  subtitle: 'Full Spring context, real database, slow feedback.',
  files: [
    {
      file: 'BookingApiControllerIntegrationTest.java',
      segments: [
        {
          role: 'other',
          text: `@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class BookingApiControllerIntegrationTest {

    @Autowired MockMvc mockMvc;
    @Autowired BookingRepository bookingRepository;
    @Autowired RoomRepository roomRepository;
    @Autowired UserRepository userRepository;

`,
        },
        {
          role: 'happy',
          text: `    // Happy path: update booking successfully
    @Test
    void updateBooking_shouldReturnOk_whenRequestIsValid() throws Exception {
        User user = userRepository.save(new User("testuser"));
        Room room = roomRepository.save(new Room("Room A"));
        Booking booking = bookingRepository.save(new Booking(user, room,
                LocalDateTime.now().plusDays(1),
                LocalDateTime.now().plusDays(1).plusHours(1)));

        String json = """
                {
                    "roomId": %d,
                    "startTime": "%s",
                    "endTime": "%s"
                }
                """.formatted(room.getId(),
                        LocalDateTime.now().plusDays(2).toString(),
                        LocalDateTime.now().plusDays(2).plusHours(1).toString());

        mockMvc.perform(put("/api/bookings/" + booking.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.roomId").value(room.getId()));
    }

`,
        },
        {
          role: 'bad',
          text: `    // Bad path: booking does not exist
    @Test
    void updateBooking_shouldReturn404_whenBookingNotFound() throws Exception {
        String json = """
                { "roomId": 1, "startTime": "2025-01-01T10:00", "endTime": "2025-01-01T11:00" }
                """;

        mockMvc.perform(put("/api/bookings/999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isNotFound());
    }

`,
        },
        {
          role: 'edge',
          text: `    // Edge case: start time equals end time
    @Test
    void updateBooking_shouldReturn400_whenStartTimeEqualsEndTime() throws Exception {
        User user = userRepository.save(new User("testuser"));
        Room room = roomRepository.save(new Room("Room B"));
        Booking booking = bookingRepository.save(new Booking(user, room,
                LocalDateTime.now().plusDays(1),
                LocalDateTime.now().plusDays(1).plusHours(1)));

        String sameTime = LocalDateTime.now().plusDays(3).toString();
        String json = """
                { "roomId": %d, "startTime": "%s", "endTime": "%s" }
                """.formatted(room.getId(), sameTime, sameTime);

        mockMvc.perform(put("/api/bookings/" + booking.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isBadRequest());
    }
`,
        },
        {
          role: 'other',
          text: `}
`,
        },
      ],
    },
  ],
}

/** @type {import('./codeExamples').CodeExample} */
export const afterTestExample = {
  id: 'test-after',
  title: 'After (unit tests + integration tests)',
  subtitle: 'Isolated, fast, one concern per test.',
  files: [
    {
      file: 'BookingServiceTest.java',
      segments: [
        {
          role: 'other',
          text: `@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock BookingRepository bookingRepository;
    @Mock RoomRepository roomRepository;
    @Mock BookingMapper bookingMapper;
    @InjectMocks BookingService bookingService;

`,
        },
        {
          role: 'happy',
          text: `    // Happy path: update booking successfully
    @Test
    void updateBooking_shouldReturnResponse_whenRequestIsValid() {
        Booking existing = TestFixtures.booking();
        Room room = TestFixtures.room();
        BookingRequest request = new BookingRequest(
                room.getId(),
                LocalDateTime.now().plusDays(2),
                LocalDateTime.now().plusDays(2).plusHours(1));

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(roomRepository.findById(request.roomId())).thenReturn(Optional.of(room));
        when(bookingRepository.findConflictingBookingsExcluding(
                room.getId(), 1L, request.startTime(), request.endTime()))
                .thenReturn(List.of());
        when(bookingRepository.save(existing)).thenReturn(existing);
        when(bookingMapper.toResponse(existing)).thenReturn(new BookingResponse(1L, room.getId()));

        BookingResponse result = bookingService.updateBooking(1L, request);

        assertNotNull(result);
        verify(bookingMapper).mapRequestToEntity(request, existing, existing.getUser(), room);
        verify(bookingRepository).save(existing);
    }

`,
        },
        {
          role: 'bad',
          text: `    // Bad path: booking does not exist
    @Test
    void updateBooking_shouldThrow_whenBookingNotFound() {
        when(bookingRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> bookingService.updateBooking(1L, anyValidRequest()));
    }

`,
        },
        {
          role: 'edge',
          text: `    // Edge case: start time equals end time
    @Test
    void updateBooking_shouldThrow_whenStartTimeEqualsEndTime() {
        Booking existing = TestFixtures.booking();
        LocalDateTime same = LocalDateTime.now().plusDays(3);
        BookingRequest request = new BookingRequest(1L, same, same);

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(existing));

        assertThrows(IllegalArgumentException.class,
                () -> bookingService.updateBooking(1L, request));
    }
`,
        },
        {
          role: 'other',
          text: `}
`,
        },
      ],
    },
    {
      file: 'BookingApiControllerIntegrationTest.java',
      display: 'secondary',
      segments: [
        {
          role: 'other',
          text: `// Kept unchanged as regression safety net.
// These tests still pass — proving the refactoring
// did not change system behavior.

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class BookingApiControllerIntegrationTest {
    // ... same tests as before, untouched ...
}
`,
        },
      ],
    },
  ],
}
