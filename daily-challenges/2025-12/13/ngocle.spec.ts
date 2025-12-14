// 2024-09-20
/*# Javascript
## Đề bài:
Tìm số lớn nhất trong mảng.

Cho một mảng các số nguyên, bạn cần tìm ra số lớn nhất trong mảng đó. Trong bài tập này, bạn sẽ viết một hàm để thực hiện việc tìm kiếm số lớn nhất.

### Yêu cầu:
- Viết một hàm JavaScript có tên findLargestNumber để tìm số lớn nhất trong một mảng các số nguyên.
- Nếu mảng rỗng, trả về thông báo "Mảng rỗng".*/
const number = [11,2,3,4,5,6,7,8,9,10];

function findLargestNumber(arr: number[]){
    let max = arr[0];
    for(let i = 0; i < arr.length; i++){
        if(max < arr[i]){
            max = arr[i];
        }
    }
    return max;
}

const maxNumber = findLargestNumber(number);
console.log(maxNumber);

/*## Đề bài
Viết code automation cho test case sau:
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 5: Xử lý mouse event
- Click vào ô: "Nhấn hoặc nhấn đúp vào đây!"
- Kiểm tra: số lần nhấn = 1, loại nhấn: đơn, phím kèm theo: không có
- Double click vào ô: "Nhấn hoặc nhấn đúp vào đây!"
- Kiểm tra: số lần nhân = 3, loại nhấn: đúp, phím kèm theo: không có
- Giữ shift và click vào ô: "Nhấn hoặc nhấn đúp vào đây!"
- Kiểm tra: số lần nhấn = 4, loại nhấn: đơn, phím kèm theo: Shift*/

import {test, expect} from "@playwright/test"

test("Bài học 5", async({page}) => {
    await test.step("Go to Material page", async() =>{
        await page.goto("https://material.playwrightvn.com/");
    })
    await test.step("Got to Bài 5", async() => {
        await page.locator(`//a[contains(text(), 'Xử lý mouse event')]`).click();
    })
    await test.step(`Click one`, async() => {
        await page.locator(`//div[@id='clickArea']`).click();
    })
    await test.step("Verify value", async() => {
        await expect(page.locator(`//p[@id ='clickCount']`)).toHaveText("Số lần nhấn: 1");
        await expect(page.locator(`//p[@id ='clickType']`)).toHaveText("Loại nhấn: Đơn");
        await expect(page.locator(`//p[@id ='modifierKeys']`)).toHaveText("Phím kèm theo: Không có");
    })
    await test.step("Double click", async() => {
        await page.locator(`//div[@id='clickArea']`).dblclick();
    })
    await test.step("Verify value", async() => {
        await expect(page.locator(`//p[@id ='clickCount']`)).toHaveText("Số lần nhấn: 3");
        await expect(page.locator(`//p[@id ='clickType']`)).toHaveText("Loại nhấn: Đúp");
        await expect(page.locator(`//p[@id ='modifierKeys']`)).toHaveText("Phím kèm theo: Không có");
    })
    await test.step("Shift + Click", async() => {
        await page.keyboard.down('Shift');
        await page.locator(`//div[@id='clickArea']`).click();
        await page.keyboard.up('Shift');
    })
    await test.step("Verify value", async() => {
        await expect(page.locator(`//p[@id ='clickCount']`)).toHaveText("Số lần nhấn: 4");
        await expect(page.locator(`//p[@id ='clickType']`)).toHaveText("Loại nhấn: Đơn");
        await expect(page.locator(`//p[@id ='modifierKeys']`)).toHaveText("Phím kèm theo: Shift");
        await page.close();
    })
})

//2024-09-21
/*Email là một thông tin nhạy cảm và đôi khi chúng ta cần thay thế email trong một chuỗi bằng một chuỗi cố định như "hidden@example.com". Trong bài tập này, bạn sẽ viết một hàm để tìm và thay thế tất cả các địa chỉ email trong một chuỗi văn bản.

Yêu cầu:
Viết một hàm JavaScript có tên replaceEmail để thay thế tất cả các địa chỉ email trong chuỗi văn bản đầu vào bằng chuỗi "hidden@example.com".
Địa chỉ email trong chuỗi có định dạng chung là something@domain.com, trong đó:
something là tên người dùng (có thể chứa chữ cái, số, dấu chấm hoặc dấu gạch dưới).
domain.com là tên miền (có thể chứa chữ cái, dấu chấm).*/

function replaceEmail(str){
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    return str.replace(emailRegex, 'hidden@example.com');
}
 const input = "Liên hệ với tôi qua email john.doe@example.com hoặc support@mydomain.com";
 const output = replaceEmail(input);
 console.log(output);

//2024-09-22
 /*# Javascript
## Đề bài:
Số từ trong một câu là tổng số các từ cách nhau bởi khoảng trắng. Trong bài tập này, bạn sẽ viết một hàm để đếm số từ trong một chuỗi được người dùng nhập vào. Một từ được định nghĩa là bất kỳ chuỗi ký tự nào không có khoảng trắng.
### Yêu cầu:
- Viết một hàm JavaScript có tên `countWords` để đếm số từ trong một chuỗi văn bản.
- Hàm sẽ nhận vào một chuỗi và trả về số từ trong chuỗi đó.
- Chuỗi có thể chứa các dấu câu như dấu chấm, dấu phẩy, hoặc dấu chấm than, nhưng chỉ tính số từ dựa trên các khoảng trắng ngăn cách.*/
function countWords(words: string){
    const word = words.trim();

    const newWord = word.split(" ");

    if(word === ''){
        return 'Số từ: 0';
    }

    return `Số từ: ${newWord.length}`;
}

const results = countWords("Xin chào, tôi là lập trình viên.");

console.log(results);

//2024-09-23
/*# Javascript
## Đề bài:
Cho một mảng các số nguyên, bạn cần tính tổng của tất cả các phần tử trong mảng đó. Trong bài tập này, bạn sẽ viết một hàm để thực hiện việc tính tổng các số trong mảng.

### Yêu cầu:
- Viết một hàm JavaScript có tên `sumArray` để tính tổng các số trong mảng.
- Nếu mảng rỗng, trả về thông báo `"Mảng rỗng"`.
- Nếu mảng chứa các giá trị không phải là số, bỏ qua những giá trị đó.*/
function sumArray(numbers: number[]){
    let total = 0;
    if(numbers.length === 0){
        console.log("Mảng rỗng");
    } else {
        for(let number of numbers){
            total += number;
        }
        return total;
    }
}

const numbers = [10,11,12,13,14,15];
const result = sumArray(numbers);
console.log(result);

/*# Playwright
- Sử dụng fixture `request` trong Playwright để tạo mới 1 account.
- Biết API documentation: https://demoqa.com/swagger/ */
import {request} from "@playwright/test"

test("Create account", async({request}) => {
    const baseURL = "https://demoqa.com/Account/v1/User";
    const reponse = await request.post(baseURL, {
        data: {
            userName: "ngoc02",
            password: "Ngoc@01#"
        }
    })

    const reStatus = await reponse.status();
    expect(reStatus).toBe(201);
    const reBody = await reponse.json();
    console.log(reBody);
})

//2024-09-24
/*# Javascript
## Đề bài:
Việc hiển thị ngày tháng hiện tại là một yêu cầu thường gặp trong các ứng dụng. Trong bài tập này, bạn sẽ viết một hàm để lấy ngày hiện tại và hiển thị nó theo định dạng dd/mm/yyyy.

### Yêu cầu:
- Viết một hàm JavaScript có tên `getCurrentDate` để lấy ngày hiện tại và định dạng nó theo kiểu `dd/mm/yyyy`.
- Hàm sẽ trả về ngày, tháng, và năm hiện tại, đảm bảo ngày và tháng luôn có 2 chữ số (ví dụ: ngày 1 thì phải hiển thị là 01).*/
function getCurrentDate(){
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth()+1).padStart(2, '0');
    const year = String(today.getFullYear());

    return `${day}/${month}/${year}`;
}

console.log(getCurrentDate());

/*# Playwright
- Cho trang web sau: https://demo.playwright.dev/api-mocking/
- Sử dụng kĩ thuật mocking trong Playwright để custom danh sách các loại quả trả về thành: ["Cam", "Táo", "Xoài"]*/
test("Mock fruit API", async({page}) =>{
    await page.route('**/api/v1/fruits', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify([
                { name: "Cam" },
                { name: "Táo" },
                { name: "Xoài" }
            ])
        });
    });

    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.locator('li')).toHaveText([
        'Cam',
        'Táo',
        'Xoài'
    ]);
});
