/*# Javascript
## Đề bài:
Quản lý danh sách sản phẩm bằng Object.

Trong bài tập này, bạn sẽ tạo một hệ thống quản lý danh sách sản phẩm bằng cách sử dụng đối tượng (Object). Mỗi sản phẩm sẽ có tên và giá, và bạn sẽ viết các hàm để thêm sản phẩm, xoá sản phẩm, và tính tổng giá trị của tất cả các sản phẩm trong danh sách.

### Yêu cầu:
1. Tạo một object `productList` để lưu trữ danh sách sản phẩm.
2. Viết hàm `addProduct(name, price)` để thêm sản phẩm vào danh sách. Sản phẩm sẽ có thuộc tính `name` (tên) và `price` (giá).
3. Viết hàm `removeProduct(name)` để xoá một sản phẩm khỏi danh sách theo tên sản phẩm.
4. Viết hàm `calculateTotal()` để tính tổng giá của tất cả sản phẩm trong danh sách.*/
let productList: { [key: string]: { price: number } } = {};

function addProduct(name: string, price: number) {
    productList[name] = { price };
}

function removeProduct(name: string) {
    delete productList[name];
}

function calculateTotal() {
    let total = 0;
    for (let name in productList) {
        total += productList[name].price;
    }
    return total;
}

addProduct("Matcha", 300);
addProduct("Sencha", 200);
addProduct("Hojicha", 150);
removeProduct("Hojicha");
const totalPrice = calculateTotal();
console.log(productList);
console.log(`Total Price: ${totalPrice}`);

/*# Playwright
## Đề bài
Viết code automation cho test case sau:
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 5: Puzzle drag and drop game
- Kéo thả các ô 1, 2, 3, 4 vào ô tương ứng.
- Verify message trong alert xuất hiện là: "Congratulations! You completed the puzzle."*/

import { test, expect } from "@playwright/test"

test("Puzzle Game", async ({ page }) => {
    await test.step("Go to Material page", async () => {
        await page.goto('https://material.playwrightvn.com/');
    })

    await test.step("Click vào: Bài học 5: Puzzle drag and drop game", async () => {
        await page.locator(`//a[contains(text(), 'Puzzle drag and drop game')]`).click();
    })

    await test.step("Kéo thả các ô 1, 2, 3, 4 vào ô tương ứng.", async () => {
        page.once('dialog', async (dialog) => {
            console.log(dialog.message());              // In ra message
            expect(dialog.message()).toBe("Congratulations! You completed the puzzle.");  // Verify message
            await dialog.accept();                      // Bấm OK
        });

        for (let i = 1; i <= 4; i++) {
            const start = `//div[@id='piece-${i}']`;
            const end = `//div[@data-piece='${i}']`;

            await page.dragAndDrop(start, end);
        }

        await page.close();
    })
})