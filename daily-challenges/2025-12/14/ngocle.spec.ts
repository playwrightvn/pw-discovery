import{test, expect} from "@playwright/test"
//2025-12-25
/*# Javascript
## Đề bài:
Cho một chuỗi bất kỳ, có thể chứa các khoảng trắng ở đầu, ở cuối hoặc giữa các từ. Nhiệm vụ của bạn là viết một hàm để xóa tất cả các khoảng trắng dư thừa, giữ lại chỉ một khoảng trắng giữa các từ, và đảm bảo không có khoảng trắng ở đầu hoặc cuối chuỗi.

### Yêu cầu:
- Viết một hàm JavaScript có tên `trimSpaces` để loại bỏ tất cả các khoảng trắng dư thừa trong chuỗi.
- Đảm bảo giữa các từ chỉ có một khoảng trắng.
- Loại bỏ tất cả khoảng trắng ở đầu và cuối chuỗi.*/
let str = "   Xin   chào   mọi người   ";

function trimSpaces(str:string){
    let result = str.trim().replace(/\s+/g, " ");

    return result;
}

console.log(trimSpaces(str));
/*Note:
- trim() → bỏ space ở đầu và cuối
- \s+ → khớp 1 hoặc nhiều ký tự khoảng trắng (space, tab, xuống dòng…)
-replace(/\s+/g, " ") → thay tất cả chuỗi khoảng trắng liên tiếp bằng 1 space*/

/*# Playwright
- Cho trang web sau: https://material.playwrightvn.com/017-detect-user-agent.html
- Sử dụng kĩ thuật emulation trong Playwright để set trạng thái của location, camera và microphone thành đã cấp quyền*/

test("Permission", async({context, page}) => {
    await context.grantPermissions(['geolocation', 'camera', 'microphone']);
    await page.goto("https://material.playwrightvn.com/017-detect-user-agent.html");
})
