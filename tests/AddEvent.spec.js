// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

// Register your own account on the site, then set these environment variables
// (or replace the fallback values below).
const USER_EMAIL = process.env.EVENTHUB_EMAIL || 'lax@gmail.com';
const USER_PASSWORD = process.env.EVENTHUB_PASSWORD || 'Lax@1234';

// ---------- Helpers ----------

/** @param {import('@playwright/test').Page} page */
async function login(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByPlaceholder('you@email.com').fill(USER_EMAIL);
  await page.getByLabel('Password').fill(USER_PASSWORD);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' }).first()).toBeVisible();
}

/** Returns a local date 7 days from now, formatted for a datetime-local input. */
function futureDateValue(daysAhead = 7) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** @param {import('@playwright/test').Locator} eventCard */
async function getSeatCount(eventCard) {
  const seatText = await eventCard.getByText(/seat/i).first().innerText();
  const match = seatText.match(/\d+/);
  if (!match) {
    throw new Error(`No seat count found in text: "${seatText}"`);
  }
  return parseInt(match[0], 10);
}

// ---------- Test ----------

test.only('create an event, book it, and verify seats drop by 1', async ({ page }) => {
  test.setTimeout(60_000);

  const eventTitle = `Test Event ${Date.now()}`;
  const eventCards = page.getByTestId('event-card');
  const matchedEventCard = eventCards.filter({ hasText: eventTitle });
  let seatsBeforeBooking=0;
  let bookingRef='';

  await test.step('Step 1: Login', async () => {
    await login(page);
  });

  await test.step('Step 2: Create a new event', async () => {
    await page.goto(`${BASE_URL}/admin/events`);
    await page.locator('#event-title-input').fill(eventTitle);
    await page.locator('#admin-event-form textarea').fill('Created by an automated Playwright test');
    await page.getByLabel('City').fill('Bhubaneswar');
    await page.getByLabel('Venue').fill('Test Convention Hall');
    await page.getByLabel('Event Date & Time').fill(futureDateValue());
    await page.getByLabel('Price ($)').fill('100');
    await page.getByLabel('Total Seats').fill('50');
    await page.locator('#add-event-btn').click();
    await expect(page.getByText('Event created!')).toBeVisible();
  });

  await test.step('Step 3: Find the event card and capture seats', async () => {
    await page.goto(`${BASE_URL}/events`);
    await expect(eventCards.first()).toBeVisible();
    await expect(matchedEventCard).toBeVisible({ timeout: 5000 });
    seatsBeforeBooking = await getSeatCount(matchedEventCard);
  });

  await test.step('Step 4: Start booking', async () => {
    await matchedEventCard.getByTestId('book-now-btn').click();
  });

  await test.step('Step 5: Fill the booking form', async () => {
    await expect(page.locator('#ticket-count')).toHaveText('1');
    await page.getByLabel('Full Name').fill('Test User');
    await page.locator('#customer-email').fill(USER_EMAIL);
    await page.getByPlaceholder('+91 98765 43210').fill('+91 98765 43210');
    await page.locator('.confirm-booking-btn').click();
  });

  await test.step('Step 6: Verify booking confirmation', async () => {
    const bookingRefElement = page.locator('.booking-ref').first();
    await expect(bookingRefElement).toBeVisible();
    bookingRef = (await bookingRefElement.innerText()).trim();
  });

  await test.step('Step 7: Verify in My Bookings', async () => {
    await page.getByRole('link', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const bookingCards = page.locator('#booking-card');
    await expect(bookingCards.first()).toBeVisible();

    const matchedBookingCard = bookingCards.filter({
      has: page.locator('.booking-ref', { hasText: bookingRef }),
    });
    await expect(matchedBookingCard).toBeVisible();
    await expect(matchedBookingCard).toContainText(eventTitle);
  });

  await test.step('Step 8: Verify seat reduction', async () => {
    await page.goto(`${BASE_URL}/events`);
    await expect(eventCards.first()).toBeVisible();
    await expect(matchedEventCard).toBeVisible();

    const seatsAfterBooking = await getSeatCount(matchedEventCard);
    expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
    page.pause();
  });
});