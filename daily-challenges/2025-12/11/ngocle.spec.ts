/*# Javascript
## Đề bài:
Tuổi của một người được tính dựa trên năm sinh của họ và năm hiện tại. Trong bài tập này, bạn sẽ viết một hàm để tính tuổi dựa trên năm sinh được nhập vào. Biết công thức tính tuổi:
```
Tuổi = Năm hiện tại - Năm sinh
```

### Yêu cầu:
- Viết một hàm JavaScript có tên `calculateAge` để tính số tuổi của một người dựa trên năm sinh của họ.
- In ra số tuổi tương ứng với năm hiện tại.
- Nếu năm sinh lớn hơn năm hiện tại, in ra một thông báo lỗi "Năm sinh không hợp lệ."*/
function calculateAge(birthYear: number){
    const currentYear  = new Date().getFullYear();
    let age = 0;
    if(currentYear > birthYear){
        age = currentYear - birthYear;
        console.log(`Tuổi hiện tại là: ${age}`);
    } else{
        console.log('Năm sinh không hợp lệ.')
    }
}
calculateAge(1988);

/*# Playwright
## Đề bài
Viết code automation cho test case sau:
- Đi tới trang: https://material.playwrightvn.com/
- Click vào: Bài học 3: Todo page
- Thêm vào todo có nội dung: Xin chào, đây là bài thực hành ngày 18 tháng 9
- Verify chỉ có 1 Todo duy nhất được add vào.
- Sửa nội dung Todo: Xin chào, đây là bài thực hành ngày 18 tháng 9 - phiên bản đã chỉnh sửa
- Verify nội dung đã được chỉnh sửa
- Xoá Todo
- Verify Todo đã được xoá.*/
import {test, expect} from "@playwright/test"

test("Todo page", async({page}) => {
    await test.step("Go to material page", async() =>{
        await page.goto('https://material.playwrightvn.com/');
    })

    await test. step("Click vào: Bài học 3: Todo page", async() => {
        await page.locator(`//a[contains(text(), 'Todo page')]`).click();
    })

    await test.step("Thêm vào todo", async() => {
        await page.locator(`//input[@id='new-task']`).fill('Xin chào, đây là bài thực hành ngày 18 tháng 9');
        await page.locator(`//button[@id='add-task']`).click();
    })

    await test.step("Verify chỉ có 1 Todo duy nhất được add vào.", async() => {
        await expect(page.locator(`//ul[@id='task-list']/descendant::span`)).toHaveText('Xin chào, đây là bài thực hành ngày 18 tháng 9');
    })

    await test.step("Sửa nội dung Todo", async() => {
        // Listen dialog
        page.once('dialog', async dialog => {
        console.log("Popup text:", dialog.message()); // "Edit Task"
        await dialog.accept("Xin chào, đây là bài thực hành ngày 18 tháng 9 - phiên bản đã chỉnh sửa"); // Nhập value vào input
        // hoặc dialog.dismiss() để Cancel
        });

        await page.locator(`//ul[@id='task-list']/descendant::button[text()='Edit']`).click();
        await expect(page.locator(`//ul[@id='task-list']/descendant::span`)).toHaveText('Xin chào, đây là bài thực hành ngày 18 tháng 9 - phiên bản đã chỉnh sửa');
    })

    await test.step("Xoá Todo", async() => {
        page.once('dialog', async dialog => {
            console.log(dialog.message());
            await dialog.accept(); // OK
            // await dialog.dismiss(); // Cancel
        });
        await page.locator("//ul[@id='task-list']/descendant::button[text()='Delete']").click();
        await expect(page.locator(`//ul[@id='task-list']/li`)).toHaveCount(0);
        await page.close();
    })
})
