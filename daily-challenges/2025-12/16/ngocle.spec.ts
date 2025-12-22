/*# Javascript
## Đề bài:
Cho một mảng chứa các số nguyên, bạn cần viết một hàm để đếm xem có bao nhiêu số nguyên tố trong mảng đó. Một số nguyên tố là số lớn hơn 1 và chỉ chia hết cho 1 và chính nó.*/
const numArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

//Kiểm tra 1 số có phải là số nguyên tố ko
function isPrime(num: number){
    if(num <2){
        return false;
    }
    for(let i=2; i<=Math.sqrt(num); i++){
        if(num%i === 0){
            return false;
        }
    }
    return true;
}

//Tìm số nguyên tố trong mảng
function countPrimes(arr: number[]){
    const primeNumber = [];
    let count = 0
    for(let i=0; i< arr.length; i++){
        if(isPrime(arr[i])){
            // primeNumber.push(arr[i]);
            count ++
        }
    }
    return count;
}
const result = countPrimes(numArray);
console.log(`Số lượng số nguyên tố: ${result}`);

/*## Đề bài:
Tính toán khoảng cách giữa hai ngày là một vấn đề thường gặp khi xử lý automation test.*/
  // helper: parse 'dd/mm/yyyy' -> Date
function convertDate(inputDate: string){
   const [day, month, year] = inputDate.split('/').map(Number);
    return new Date(year, month - 1, day); // month bắt đầu từ 0
} 

function calculateDateDiff(fromDate: string, toDate: string){
    const start = convertDate(fromDate);
    const end = convertDate(toDate);
      const diffInMs = end.getTime() - start.getTime();
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

  return diffInDays;
}
const fromDate = "20/01/2023"
const toDate = "20/05/2023"

console.log(calculateDateDiff(fromDate, toDate));