
let stars = [];
let floatingParticles = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3)
    });
  }

  for (let i = 0; i < 35; i++) {
    floatingParticles.push({
      x: random(width),
      y: random(height),
      speed: random(0.2, 0.8)
    });
  }
}

function draw() {
  background(24, 39, 43);

  drawSky();
  drawMountains();
  drawForest();
  drawMap();
  drawParticles();
}

function drawSky() {
  noStroke();

  for (let y = 0; y < height; y++) {
    let c = lerpColor(
      color(25, 42, 53),
      color(65, 76, 59),
      y / height
    );

    stroke(c);
    line(0, y, width, y);
  }

  noStroke();

  for (let star of stars) {
    fill(235, 215, 168, random(100, 220));
    circle(star.x, star.y, star.size);
  }
}

function drawMountains() {
  noStroke();

  fill(48, 65, 65);
  triangle(0, height * 0.65,
           width * 0.28, height * 0.22,
           width * 0.55, height * 0.65);

  fill(39, 57, 56);
  triangle(width * 0.35, height * 0.65,
           width * 0.72, height * 0.18,
           width, height * 0.65);

  fill(79, 91, 62);
  rect(0, height * 0.65, width, height * 0.35);
}

function drawForest() {
  noStroke();

  for (let i = 0; i < width; i += 35) {
    let h = random(45, 100);

    fill(24, 48, 39);
    triangle(
      i, height * 0.75,
      i + 18, height * 0.75 - h,
      i + 36, height * 0.75
    );
  }
}

function drawMap() {
  push();

  translate(width / 2, height * 0.72);

  let mapWidth = min(width * 0.65, 650);
  let mapHeight = min(height * 0.25, 190);

  fill(180, 148, 97);
  stroke(231, 201, 145);
  strokeWeight(2);

  rectMode(CENTER);
  rect(0, 0, mapWidth, mapHeight, 12);

  noStroke();
  fill(76, 65, 47);

  textAlign(CENTER, CENTER);
  textSize(17);
  text("THE FORGOTTEN LANDS", 0, -mapHeight * 0.32);

  stroke(107, 82, 52);
  strokeWeight(2);
  noFill();

  beginShape();
  vertex(-mapWidth * 0.35, mapHeight * 0.15);
  vertex(-mapWidth * 0.18, -mapHeight * 0.05);
  vertex(0, mapHeight * 0.12);
  vertex(mapWidth * 0.18, -mapHeight * 0.08);
  vertex(mapWidth * 0.35, mapHeight * 0.15);
  endShape();

  noStroke();
  fill(92, 65, 37);
  circle(-mapWidth * 0.3, mapHeight * 0.12, 10);
  circle(0, mapHeight * 0.12, 10);
  circle(mapWidth * 0.3, mapHeight * 0.12, 10);

  pop();
}

function drawParticles() {
  noStroke();

  for (let p of floatingParticles) {
    fill(235, 211, 157, 100);
    circle(p.x, p.y, 3);

    p.y -= p.speed;

    if (p.y < 0) {
      p.y = height;
      p.x = random(width);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
let adventureStarted = false;

function beginAdventure() {
  adventureStarted = true;

  document.querySelector(".intro").innerHTML = `
    <p class="eyebrow">RECORD ZERO · THE BEGINNING</p>

    <h1>The Journey Begins</h1>

    <p class="subtitle">
      An old map has been discovered.
      Five forgotten records are scattered
      across the ancient world.

      <br><br>

      Your task is to find them,
      solve their mysteries,
      and restore the Lost Archive.
    </p>

    <button onclick="openFirstRecord()">
      Explore the Map
    </button>
  `;
}

function openFirstRecord() {
  document.querySelector(".intro").innerHTML = `
    <p class="eyebrow">RECORD I · CHINA</p>

    <h1>The Imperial Mystery</h1>

    <p class="subtitle">
      In the heart of Beijing stands an ancient
      imperial palace.

      <br><br>

      Legend says its number of rooms was chosen
      for a very unusual reason.

      <br><br>

      Are you ready to investigate?
    </p>

    <button onclick="showFirstPuzzle()">
      Investigate
    </button>
  `;
}

function showFirstPuzzle() {
  document.querySelector(".intro").innerHTML = `
    <p class="eyebrow">FIRST INVESTIGATION</p>

    <h1>The Forbidden City</h1>

    <p class="subtitle">
      According to a famous legend,
      how many rooms does the Forbidden City have?
    </p>

    <div class="answers">
      <button onclick="checkAnswer(10000)">10,000</button>
      <button onclick="checkAnswer(9999.5)">9,999½</button>
      <button onclick="checkAnswer(8888)">8,888</button>
    </div>

    <p id="feedback"></p>
  `;
}

function checkAnswer(answer) {
  const feedback = document.getElementById("feedback");

  if (answer === 9999.5) {
    feedback.innerHTML =
      "Correct! The legend says 9,999½ rooms. Your first record has been recovered!";
    feedback.style.color = "#e8c98e";
  } else {
    feedback.innerHTML =
      "Not quite, explorer. Think about the Jade Emperor's heavenly palace!";
    feedback.style.color = "#f0a58b";
  }
}
