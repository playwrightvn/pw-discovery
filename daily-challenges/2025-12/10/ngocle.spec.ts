/*# Javascript
## Đề bài:
Số nguyên tố là một số tự nhiên lớn hơn 1 và chỉ chia hết cho 1 và chính nó. Trong bài tập này, bạn sẽ viết một hàm để kiểm tra xem một số có phải là số nguyên tố hay không.

Một số nguyên tố là số chỉ có đúng hai ước là 1 và chính nó. Để kiểm tra một số n có phải số nguyên tố hay không, bạn cần kiểm tra xem n có chia hết cho bất kỳ số nào từ 2 đến căn bậc hai của n không. Nếu có, nó không phải số nguyên tố

### Yêu cầu:
- Viết một hàm JavaScript có tên `isPrime` để kiểm tra xem một số có phải là số nguyên tố không.
- Nếu số là số nguyên tố, in ra "Số này là số nguyên tố". Nếu không phải, in ra "Số này không phải là số nguyên tố".*/

function isPrime(num: number) {
    if (num < 2) {
        console.log(`${num} Số này không phải là số nguyên tố`);
        return;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            console.log(`${num} Số này không phải là số nguyên tố`);
            return;
        }
    }

    console.log(`${num} Số này là số nguyên tố`);
}

isPrime(1);
isPrime(10);
isPrime(7);

/*# Playwright
## Đề bài
Viết code automation cho test case sau:
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 2: Product page
- Thêm vào giỏ hàng 2 sản phẩm 1.
- Thêm vào giỏ hàng 2 sản phẩm 2.
- Thêm vào giỏ hàng 3 sản phẩm 3.

- Kiểm số lượng sản phẩm đúng.
- (Nâng cao) Kiểm tra tổng tiền sản phẩm đúng (tổng tiền = tổng (số lượng * đơn giá))*/

import { test, expect } from "@playwright/test"

test("Add Product", async ({ page }) => {
    const row = page.locator('//tbody//tr');

    await test.step("Go to Product Page", async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator(`//a[contains(text(), 'Product page')]`).click();
    })

    await test.step("Thêm vào giỏ hàng 2 sản phẩm 1.", async () => {
        await page.locator(`//button[@data-product-id = 1]`).dblclick();
    })

    await test.step("Thêm vào giỏ hàng 2 sản phẩm 2.", async () => {
        await page.locator(`//button[@data-product-id = 2]`).dblclick();
    })

    await test.step("Thêm vào giỏ hàng 3 sản phẩm 3.", async () => {
        for (let i = 0; i < 3; i++) {
            await page.locator(`//button[@data-product-id = 3]`).click();
        }
    })

    await test.step("Kiểm số lượng sản phẩm đúng.", async () => {
        const expectedValue = ['2', '2', '3'];
        await expect(row).toHaveCount(3);
        for (let i = 0; i < 3; i++) {
            const col = await row.nth(i).locator("td").nth(2);
            await expect(col).toHaveText(expectedValue[i]);
        }
    })

    await test.step("Kiểm tra tổng tiền sản phẩm đúng ", async () => {
        const totalPrice = await page.locator(`tbody tr td:nth-child(4)`).allInnerTexts()
        const values = totalPrice.map(t => Number(t.replace("$", "").trim()));
        const cartTotal = values.reduce((sum, v) => sum + v, 0);
        const displayedTotal = Number.parseInt((await page.locator("//td[@class = 'total-price']").innerText()).replace('$', ''));
        expect(cartTotal).toBe(displayedTotal);
        await page.close();
    })
})

