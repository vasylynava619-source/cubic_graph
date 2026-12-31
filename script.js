const a = document.querySelector('#a');
const b = document.querySelector('#b');
const c = document.querySelector('#c');
const d = document.querySelector('#d');
const order = document.querySelector('#order');
const xMin = document.querySelector('#xMin');
const xMax = document.querySelector('#xMax');
const reset = document.querySelector('#reset');
const chart = document.querySelector('#chart');
const title = document.querySelector('#title');

let x = [];
let y = [];

const myChart = new Chart(chart, {
    type: 'line',
    data: {
        labels: x,
        datasets: [{
            label: 'y = f(x)',
            data: y,
            borderColor: '#0d6efd',
            backgroundColor: 'rgba(13, 110, 253, 0.1)',
            borderWidth: 2,
            pointRadius: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
            x: { title: { display: true, text: 'x' } },
            y: { title: { display: true, text: 'y' } }
        }
    }
});

function update() {
    const ord = Number(order.value);
    const va = parseFloat(a.value) || 0;
    const vb = parseFloat(b.value) || 0;
    const vc = parseFloat(c.value) || 0;
    const vd = parseFloat(d.value) || 0;

    let xFrom = parseFloat(xMin.value);
    let xTo = parseFloat(xMax.value);

    // Захист від некоректних значень діапазону
    if (isNaN(xFrom)) xFrom = -50;
    if (isNaN(xTo)) xTo = 50;
    if (xFrom >= xTo) {
        // якщо ввели однакові або перевернуті — міняємо місцями
        let temp = xFrom;
        xFrom = xTo;
        xTo = temp;
    }
    if (xFrom === xTo) {
        xFrom = -50;
        xTo = 50;
    }

    // Генеруємо новий масив x і y
    x = [];
    y = [];

    const step = (xTo - xFrom) / 200; // 200 точок для плавності

    for (let val = xFrom; val <= xTo; val += step) {
        x.push(Number(val.toFixed(2)));

        let res = 0;
        if (ord === 1) {
            res = va * val + vb;
        } else if (ord === 2) {
            res = va * val**2 + vb * val + vc;
        } else if (ord === 3) {
            res = va * val**3 + vb * val**2 + vc * val + vd;
        } else if (ord === 4) {
            res = va * val**4 + vb * val**3 + vc * val**2 + vd * val;
        }

        y.push(res);
    }

    myChart.data.labels = x;
    myChart.data.datasets[0].data = y;
    myChart.data.datasets[0].label = 'y = f(x), порядок ' + ord;
    myChart.update();

    // Оновлення заголовка
    if (ord === 1) {
        title.textContent = 'y = ' + va + 'x + ' + vb;
    } else if (ord === 2) {
        title.textContent = 'y = ' + va + 'x² + ' + vb + 'x + ' + vc;
    } else if (ord === 3) {
        title.textContent = 'y = ' + va + 'x³ + ' + vb + 'x² + ' + vc + 'x + ' + vd;
    } else if (ord === 4) {
        title.textContent = 'y = ' + va + 'x⁴ + ' + vb + 'x³ + ' + vc + 'x² + ' + vd + 'x';
    }
}

a.addEventListener('change', update);
b.addEventListener('change', update);
c.addEventListener('change', update);
d.addEventListener('change', update);
order.addEventListener('change', update);
xMin.addEventListener('change', update);
xMax.addEventListener('change', update);

reset.addEventListener('click', function() {
    order.value = '3';
    a.value = 0.5;
    b.value = 0;
    c.value = -2;
    d.value = 0;
    xMin.value = -50;
    xMax.value = 50;
    update();
});

update();