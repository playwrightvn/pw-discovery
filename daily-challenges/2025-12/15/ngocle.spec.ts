import { test, expect } from "@playwright/test"
/*# Javascript
## Đề bài:
Viết một hàm để tính tiền tip dựa trên tổng hóa đơn và tỷ lệ phần trăm tip.

### Yêu cầu:
- Viết một hàm JavaScript có tên `calculateTip` có 2 tham số: tổng hóa đơn và tỷ lệ tip(%) để tính tiền tip.*/
function calculateTip(totalBill: number, tipRace: number) {
    let tips = totalBill * tipRace / 100;
    return tips
}

console.log(`Tip: ${calculateTip(100, 15)}`);

/*# Playwright
- Cho trang web sau: https://material.playwrightvn.com/021-import-export.html
- Thực hiện thao tác:
    - Tìm kiếm học sinh theo lớp: A4
    - Verify chỉ có 1 học sinh học lớp A4
    - Xóa nội dung tìm kiếm.
    - Verify tất cả các học sinh xuất hiện.*/

test("Tìm kiếm", async({page}) => {
    await page.goto("https://material.playwrightvn.com/021-import-export.html");
    await page.locator(`//select[@id='filterCriteria']`).selectOption("lop");
    await page.locator("//input[@id='searchInput']").fill("A4");
    await page.locator("//button[@id='searchButton']").click();
    const visibleRows = page.locator('tbody tr:visible');
    await expect(visibleRows).toHaveCount(1);
    await page.locator("//input[@id='searchInput']").clear();
    await page.locator("//button[@id='searchButton']").click();
    await expect(visibleRows).toHaveCount(5);
})
