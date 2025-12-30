import {test} from '@playwright/test'

// 2024-10-1

test.describe("Demo annotation", () => {
    test.beforeEach(async({isMobile}) => {
        test.fixme(isMobile, "Please fix me");
    });

    test("Test 01", {
        annotation:{
            type: "demo", 
            description: "https://github.com/playwrightvn/pw-discovery"}}, 
            async() => {
                console.log('Hello from test 1');
            })

    test('Test 02', async({browser}) => {
        console.log('Hello from test 2');

        test.info().annotations.push({type: "browser version", description: browser.version()});
    })
})


// 2024-10-02

function findSecondLargest(numbers: number[]){
    // Loại bỏ các phần tử trùng nhau
    const uniqueArray = Array.from(new Set(numbers));

    // Nếu ít hơn 2 số khác nhau
    if (uniqueArray.length < 2) {
        return "Không có số lớn thứ hai";
    }

    // Sắp xếp giảm dần
     uniqueArray.sort((a, b) => b - a);

    return `Số lớn thứ hai là: ${uniqueArray[1]}`;
}

console.log(findSecondLargest([12, 35, 1, 10, 34, 1]));
