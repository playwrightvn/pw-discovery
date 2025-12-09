/*# Javascript
## Đề bài:
Chuỗi (string) là một tập hợp các ký tự nối liền nhau. Trong bài tập này, bạn sẽ viết một hàm để đảo ngược chuỗi, tức là sắp xếp các ký tự của chuỗi theo thứ tự ngược lại.

### Yêu cầu:
Viết một hàm JavaScript có tên reverseString để đảo ngược một chuỗi đầu vào.
Sau khi đảo ngược chuỗi, in ra kết quả.*/
function reverseString(inputStr: string) {
    return inputStr.split('').reverse().join('');
}

const input = 'Wellcome';
const output = reverseString(input);

console.log(`${output}`);

/*# Playwright
Viết code automation cho test case sau (có thể sử copy code từ bài trước để code nhanh hơn)
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 1: Register Page (có đủ các element)
- Điền vào đầy đủ các thông tin của user
- Kiểm tra kết quả đúng như thông tin đã điền.*/

import { test, expect } from "@playwright/test"

let url = "https://material.playwrightvn.com/";
let xpathRegist = `//a[contains(@href, 'register')]`;
let xpathUser = `//input[@id='username']`;
let xpathEmail = `//input[@id='email']`;
let xpathBtn = `//button[@type='submit']`;
let xpathFemale = `//input[@id='female']`;
let xpathMale = `//input[@id='male']`;
let xpathRead = `//input[@id='reading']`;
let xpathTravel = `//input[@id='traveling']`;
let xpathCook = `//input[@id='cooking']`;


const username = "Ngoc Le";
const email = "ngoc@gmail.com";

test("2025-12-08", async ({ page }) => {
    await test.step("Go to material page => register page", async () => {
        await page.goto(url);
        await page.locator(xpathRegist).click();
    })
    await test.step("Điền vào username, email. Click button register.", async () => {
        await page.locator(xpathUser).fill(username);
        await page.locator(xpathEmail).fill(email);
        //Gender
        await page.locator("//input[@id='female']").check();
        //await page.locator("//input[@id='male']").check();
        //Hobbies
        await page.locator("//input[@id='reading']").setChecked(false);
        await page.locator("//input[@id='traveling']").setChecked(false);
        await page.locator("//input[@id='cooking']").setChecked(true);
        //Interests
        await page.locator("//select[@id='interests']").selectOption({ value: "music" });
        //Country
        await page.locator("//select[@id='country']").selectOption({ value: "australia" });
        //Date of Birth
        await page.locator("//input[@id='dob']").fill("2025-11-11");
        //Profile Picture
        //await page.locator("//input[@id='profile']").setInputFiles("tests/Img/meobeo.jpg");
        //Biography
        await page.locator("//textarea[@id='bio']").fill("PlaywrightVN Là học viện Playwright ở Việt Nam");
        //Rate US
        await page.locator("//input[@id='rating']").fill("9");
        //Favorite Color
        await page.locator("//input[@id='favcolor']").fill("#8d3535");
        //Newsletter
        await page.locator("//div[@class='tooltip']").hover();
        //Enable Feature
        await page.locator("//span[@class='slider round']").click();
        await page.locator(xpathBtn).click();
    })
    await test.step("Kiểm tra kết quả có chứa username và email tương ứng", async () => {
        await expect(page.locator(`//tbody//tr`)).toHaveCount(1);
        await expect(page.locator(`//tbody//td`).nth(1)).toHaveText(username); //nth(1) Lấy ô thứ 2 (td thứ 2) của tất cả các td trong tbody.
        await expect(page.locator(`//tbody//td`).nth(2)).toHaveText(email);// nth(2) Lấy ô thứ 3 (td thứ 3) của tất cả các td trong tbody.

        await expect(page.locator(`//tbody//td`).nth(3)).toContainText('Gender: female');
        await expect(page.locator(`//tbody//td`).nth(3)).toContainText('Hobbies: cooking');
        await expect(page.locator(`//tbody//td`).nth(3)).toContainText('Country: australia');

        await page.close();
    })
})