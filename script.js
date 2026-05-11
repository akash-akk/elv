const parameters = [

    { name: 'Front Bumper', weight: 6 },
    { name: 'Rear Bumper', weight: 6 },
    { name: 'Front Side', weight: 8 },
    { name: 'Left Side', weight: 12 },
    { name: 'Right Side', weight: 12 },
    { name: 'Back Side', weight: 8 },
    { name: 'Interior', weight: 8 },
    { name: 'Running Board Left', weight: 10 },
    { name: 'Running Board Right', weight: 10 },
    { name: 'Front Light', weight: 10 },
    { name: 'Rear Light', weight: 10 }

];

const meanings = {

    10: 'Excellent',
    9: 'Minor Scratch',
    8: 'Major Scratch',
    7: 'Minor Dent',
    6: 'Major Dent',
    5: 'Minor Dent + Rust',
    4: 'Major Dent + Rust',
    3: 'Minor Accidental',
    2: 'Major Accidental',
    1: 'Total Loss'

};

const table = document.getElementById('ratingTable');

parameters.forEach((param) => {

    let options = '';

    for(let i = 10; i >= 1; i--){

        options += `
            <option value="${i}">
                ${i} - ${meanings[i]}
            </option>
        `;
    }

    table.innerHTML += `

        <tr>

            <td>${param.name}</td>

            <td>
                <select class="rating" data-weight="${param.weight}">
                    ${options}
                </select>
            </td>

        </tr>

    `;

});

function calculateELV(){

    const mv = parseFloat(document.getElementById('maxValue').value) || 0;

    let score = 0;

    document.querySelectorAll('.rating').forEach(r => {

        let rating = parseFloat(r.value);
        let weight = parseFloat(r.dataset.weight);

        score += (rating / 10) * weight;

    });

    let conditionPercent = score;

    let adjustedMV = mv;

    // 85% Logic
    if(conditionPercent < 85){

        let diff = 85 - conditionPercent;

        adjustedMV = mv * (1 - diff / 100);

    }

    let finalValue = adjustedMV;

    // Engine
    if(document.getElementById('engine').value === 'Not Working'){

        finalValue -= mv * 0.14;

    }

    // Alloy
    if(document.getElementById('alloy').value === 'Yes'){

        finalValue += mv * 0.08;

    }

    // Tyre
    if(document.getElementById('tyre').value === 'Good'){

        finalValue += mv * 0.06;

    }

    // Battery
    if(document.getElementById('battery').value === 'No'){

        finalValue -= 1000;

    }

    // Spare
    if(document.getElementById('spare').value === 'No'){

        finalValue -= 700;

    }

    // Music
    if(document.getElementById('music').value === 'No'){

        finalValue -= 500;

    }

    // CNG
    if(document.getElementById('cng').value === 'Yes'){

        finalValue += 1500;

    }

    document.getElementById('conditionPercent').innerText =
        conditionPercent.toFixed(2) + '%';

    document.getElementById('adjustedMV').innerText =
        '₹' + Math.round(adjustedMV).toLocaleString();

    document.getElementById('finalValue').innerText =
        '₹' + Math.round(finalValue).toLocaleString();

}

// Dark Mode Toggle

const toggle = document.getElementById('toggleTheme');

toggle.addEventListener('click', () => {

    document.body.classList.toggle('dark');

    if(document.body.classList.contains('dark')){

        toggle.innerHTML = '☀️';

    } else {

        toggle.innerHTML = '🌙';

    }

});