import { test, expect } from '@playwright/test';

test('WebSocket echo - receive sent message', async ({ page }) => {
  let receivedMessage: string | null = null;

  // Lắng nghe WebSocket
  page.on('websocket', ws => {
    // Lắng nghe frame nhận về
    ws.on('framereceived', event => {
      receivedMessage = event.payload.toString();
    });
  });

  // Truy cập trang WebSocket echo
  await page.goto('https://echo.websocket.org/.ws');

  console.log(receivedMessage);

  // Gửi message "hello" qua WebSocket
  await page.evaluate(() => {
    const ws = new WebSocket('wss://echo.websocket.org/.ws');
    ws.onopen = () => {
      ws.send('hello');
    };
  });

  // Chờ message được nhận
   await page.waitForTimeout(1000);
   console.log(receivedMessage);

  // Assert
  expect(receivedMessage).toBe('hello');
});
