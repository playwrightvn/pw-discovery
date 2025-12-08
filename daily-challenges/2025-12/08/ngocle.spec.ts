/* ## Javascript
## Đề bài:
Chỉ số BMI (Body Mass Index) là một chỉ số được sử dụng để đánh giá mức độ béo hay gầy của một người, từ đó xác định tình trạng sức khỏe của cơ thể dựa trên chiều cao và cân nặng. Công thức tính BMI như sau:
```
BMI = cân nặng (kg) / (chiều cao (m) * chiều cao (m))
```
### Yêu cầu:
- Viết một hàm JavaScript có tên `calculateBMI` để tính chỉ số BMI dựa trên chiều cao (đơn vị mét) và cân nặng (đơn vị kg) của người dùng.
- Sau khi tính toán, in ra kết quả với các phân loại theo chuẩn sau:
  - BMI < 18.5: "Gầy"
  - 18.5 <= BMI < 24.9: "Bình thường"
  - 25 <= BMI < 29.9: "Thừa cân"
  - BMI >= 30: "Béo phì"*/

function calculateBMI(weight: number, height: number) {
    const BMI = weight / (height * height);
    const prettyBMI = Number(BMI.toFixed(1));

    let typeBody: string;

    if (BMI < 18.5) {
        typeBody = "Gầy";
    } else if(BMI >= 18.5 && BMI < 24.9){
        typeBody = "Bình thường";
    } else if(BMI >= 25 && BMI < 29.9){
        typeBody = "Thừa cân";
    } else{
        typeBody = "Béo phì";
    }

    return {
        bmi: prettyBMI,
        type: typeBody
    }
}

const calculateResult = calculateBMI(63,1.55);
console.log(`BMI:${calculateResult.bmi} : ${calculateResult.type}`);

/*# Playwright
## Đề bài
Viết code automation cho test case sau:
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 1: Register Page (có đủ các element)
- Điền vào username, email. Click button register.
- Kiểm tra kết quả có chứa username và email tương ứng*/

import {test, expect} from "@playwright/test"

let url = "https://material.playwrightvn.com/";
let xpathRegist = `//a[contains(@href, 'register')]`;
let xpathUser = `//input[@id='username']`;
let xpathEmail = `//input[@id='email']`;
let xpathBtn = `//button[@type='submit']`;

const username = "Ngoc Le";
const email = "ngoc@gmail.com";

test("2025-12-08", async({page}) => {
    await test.step("Go to material page => register page", async() => {
        await page.goto(url);
        await page.locator(xpathRegist).click();
    })
    await test.step("Điền vào username, email. Click button register.", async() => {
        await page.locator(xpathUser).fill(username);
        await page.locator(xpathEmail).fill(email);
        await page.locator(xpathBtn).click();
    })
    await test.step("Kiểm tra kết quả có chứa username và email tương ứng", async() => {
        await expect(page.locator(`//tbody//tr`)).toHaveCount(1);
        await expect(page.locator(`//tbody//td`).nth(1)).toHaveText(username); //nth(1) Lấy ô thứ 2 (td thứ 2) của tất cả các td trong tbody.
        await expect(page.locator(`//tbody//td`).nth(2)).toHaveText(email);// nth(2) Lấy ô thứ 3 (td thứ 3) của tất cả các td trong tbody.
        await page.close();
    })
})