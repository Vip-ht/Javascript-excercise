const data1 = [
    { sem: '20241', course: 'IT3080', name: 'Mạng máy tính', weight: 3, int_score: 3, score: 'B'},
    { sem: '20241', course: 'IT3150', name: 'Project I', weight: 2, int_score: 3.5, score: 'B+'},
    { sem: '20241', course: 'IT3160', name: 'Nhập môn trí tuệ nhân tạo', weight: 3, int_score: 3.5, score: 'B+'},
    { sem: '20241', course: 'IT3170', name: 'Thuật toán ứng dụng', weight: 2, int_score: 3, score: 'B'},
    { sem: '20241', course: 'IT3180', name: 'Nhập môn công nghệ phần mềm', weight: 3, int_score: 2, score: 'C'},
    { sem: '20241', course: 'MI1141', name: 'Đại số', weight: 4, int_score: 0, score: 'F'},
    { sem: '20241', course: 'PE2401', name: 'Bóng bàn I', weight: 0, int_score: 2, score: 'C'},
    { sem: '20241', course: 'SSH1131', name: 'Chủ nghĩa xã hội khoa học', weight: 2, int_score: 4, score: 'A'},
];

const data2 = [
    { sem: '20242', course: 'IT3120', name: 'Phân tích thiết kế hệ thống', weight: 2, int_score: 2.5, score: 'C+'},
    { sem: '20242', course: 'IT3920', name: 'Project II', weight: 2, int_score: 4, score: 'A'},
    { sem: '20242', course: 'PE2101', name: 'Bóng chuyền I', weight: 0, int_score: 1.5, score: 'D+'},
    { sem: '20242', course: 'SSH1141', name: 'Lịch sử Đảng Cộng sản Việt Nam', weight: 2, int_score: 4, score: 'A'},
];

const table1 = document.getElementById("table20241");
const table2 = document.getElementById("table20242");

document.getElementById("sort1").addEventListener("click", sort1);
document.getElementById("sort2").addEventListener("click", sort2);

function sort1(){
    sort(data1,table1);
}
function sort2(){
    sort(data2,table2);
}

function sort(data, table){
    let newData = data.sort((a, b) => {
        if (a.int_score!==b.int_score)
            return a.int_score - b.int_score;

        return a.score.localeCompare(b.score);
    });
    updateData(newData, table);
}

function updateData(data, table){
    if (table) {
        while (table.firstChild) {
            table.firstChild.remove();
        }
    }
    
    for (let subject of data){
        let sem = subject.sem;
        let course = subject.course;
        let name = subject.name;
        let weight = subject.weight;
        let int_score = subject.int_score;
        let score = subject.score;

        const row = document.createElement('tr');
        const semCell = document.createElement('td');
        semCell.textContent = sem;
        const courseCell = document.createElement('td');
        courseCell.textContent = course;
        const nameCell = document.createElement('td');
        nameCell.textContent = name;
        const weightCell = document.createElement('td');
        weightCell.textContent = weight;
        const int_scoreCell = document.createElement('td');
        int_scoreCell.textContent = int_score;
        const scoreCell = document.createElement('td');
        scoreCell.textContent = score;
        row.appendChild(semCell);
        row.appendChild(courseCell);
        row.appendChild(nameCell);
        row.appendChild(weightCell);
        row.appendChild(int_scoreCell);
        row.appendChild(scoreCell);
        table.appendChild(row); 
    };
};

updateData(data1, table1);
updateData(data2, table2);

document.getElementById("highlight1").addEventListener("click", highlight1);
document.getElementById("highlight2").addEventListener("click", highlight2);

function highlight1(){
    highlight(table1);
}
function highlight2(){
    highlight(table2);
}

function highlight(table){
    const rows = table.getElementsByTagName('tr');
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const cells = row.getElementsByTagName('td');
        
        let found = false; 
        const cell = cells[4];    
        const cellText = cell.textContent || cell.innerText;    
        if (cellText.includes("0") || cellText.includes("4"))
            found = true;
        if (found) {
            row.style.backgroundColor = 'blue';
            row.style.color = '#fff';
        } else {
            row.style.backgroundColor = '';
            row.style.color = '';
        }
    }
}


function calc1(){
    let score_sum = 0;
    let weight_sum = 0;
    for (let subject of data1){
        let weight = subject.weight;
        let score = subject.score;
        weight_sum += weight;
        score_sum += score*weight;
    }
    let aver = score_sum/weight_sum;
    document.getElementById("GPA-1").innerHTML = aver;
}

document.getElementById("GPA1").addEventListener("click", calc1);