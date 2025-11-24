function myFunction() {
  document.getElementById("demo").innerHTML = "Thank you!";
}

const originalAmounts = {
    egg: 4,
    milk: 60,
    oil: 45,
    cornstarch: 55,
    flour: 55,
    sugar: 90,
    cream: 600,
    sugar2: 100,
    vanilla: 1,
    strawberry: 370,
  };

function myFunction2() {
    let x = document.getElementById("mySelect").value;

    document.getElementById('egg').textContent = originalAmounts.egg * x;
    document.getElementById('milk').textContent = originalAmounts.milk * x;
    document.getElementById('oil').textContent = originalAmounts.oil * x;
    document.getElementById('cornstarch').textContent = originalAmounts.cornstarch * x;
    document.getElementById('flour').textContent = originalAmounts.flour * x;
    document.getElementById('sugar').textContent = originalAmounts.sugar * x;
    document.getElementById('cream').textContent = originalAmounts.cream * x;
    document.getElementById('sugar2').textContent = originalAmounts.sugar2 * x;
    document.getElementById('vanilla').textContent = originalAmounts.vanilla * x;
    document.getElementById('strawberry').textContent = originalAmounts.strawberry * x;
}
