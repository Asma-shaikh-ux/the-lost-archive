

let stars = [];
let particles = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      alpha: random(80, 220)
    });
  }

  for (let i = 0; i < 35; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      size: random(2, 5),
      speed: random(0.2, 0.7),
      alpha: random(50, 150)
    });
  }

  document
    .getElementById("startButton")
    .addEventListener("click", beginAdventure);
}

function draw() {
  clear();

  // Golden background glow
  noStroke();

  for (let i = 0; i < 8; i++) {
    fill(190, 151, 87, 5);
    ellipse(width / 2, height / 2, 250 + i * 75);
  }

  // Twinkling stars
  for (let star of stars) {
    let flicker = sin(frameCount * 0.03 + star.x) * 50;

    fill(230, 213, 174, star.alpha + flicker);
    circle(star.x, star.y, star.size);
  }

  // Floating golden particles
  for (let p of particles) {
    fill(211, 174, 107, p.alpha);
    circle(p.x, p.y, p.size);

    p.y -= p.speed;

    if (p.y < -10) {
      p.y = height + 10;
      p.x = random(width);
    }
  }
}

// ====================================
// OPENING
// ====================================

function beginAdventure() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE ARCHIVE HAS AWAKENED</p>

    <h1>An Invitation</h1>

    <p class="subtitle">
      Somewhere beyond the pages of forgotten history,
      an old archive waits to be discovered.
      <br><br>
      Five records have been lost.
      Their secrets remain untouched.
      <br><br>
      And someone has left you a message...
    </p>

    <button onclick="openFirstRecord()">
      Enter the Archive
    </button>

    <p class="footer-note">
      Every mystery begins with a single discovery.
    </p>
  `;
}

// ====================================
// RECORD I: THE IMPERIAL SECRET
// ====================================

function openFirstRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD I — THE IMPERIAL SECRET</p>

    <h1>The Forbidden Palace</h1>

    <p class="subtitle">
      In the heart of ancient Beijing stands a palace
      filled with centuries of secrets.
      <br><br>
      Legend tells of 9,999½ rooms.
      The missing half was said to belong to heaven itself.
      <br><br>
      But something unusual has been written
      in the margin of this record...
    </p>

    <button onclick="showFirstPuzzle()">
      Examine the Clue
    </button>
  `;
}

function showFirstPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">A MESSAGE IN THE MARGINS</p>

    <h1>The First Clue</h1>

    <p class="subtitle">
      "Some discoveries are not found in ancient rooms.
      Sometimes, they happen when a conversation
      makes you forget how quickly time passes."
      <br><br>
      What does the archivist believe is worth preserving?
    </p>

    <button onclick="checkFirstAnswer('treasure')">
      A hidden treasure
    </button>
    <br><br>

    <button onclick="checkFirstAnswer('conversation')">
      A good conversation
    </button>
    <br><br>

    <button onclick="checkFirstAnswer('crown')">
      An emperor's crown
    </button>
  `;
}

function checkFirstAnswer(answer) {
  if (answer === "conversation") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD I RECOVERED</p>

      <h1>A Small Discovery</h1>

      <p class="subtitle">
        Correct.
        <br><br>
        The archivist has written:
        <br><br>
        "Strange, isn't it? Some conversations
        become memories before you even realise it."
        <br><br>
        One record has been restored.
        Four remain hidden.
      </p>

      <button onclick="openSecondRecord()">
        Continue Exploring
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">NOT QUITE</p>

      <h1>Look Closer</h1>

      <p class="subtitle">
        The answer is hidden in the archivist's words.
        Perhaps try looking beyond material things.
      </p>

      <button onclick="showFirstPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD II: THE SUN GOD'S SECRET
// ====================================

function openSecondRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD II — THE SUN GOD'S SECRET</p>

    <h1>The Egyptian Scroll</h1>

    <p class="subtitle">
      An ancient scroll has been discovered beneath
      the sands of Egypt.
      <br><br>
      Its faded illustrations show a great sun
      travelling across the sky.
      <br><br>
      The next secret belongs to the god of the sun.
    </p>

    <button onclick="showSecondPuzzle()">
      Unroll the Scroll
    </button>
  `;
}

function showSecondPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">AN ANCIENT RIDDLE</p>

    <h1>The Sun God</h1>

    <p class="subtitle">
      Which Egyptian god was associated with the sun
      and its journey across the sky?
    </p>

    <button onclick="checkSecondAnswer('anubis')">
      Anubis
    </button>
    <br><br>

    <button onclick="checkSecondAnswer('ra')">
      Ra
    </button>
    <br><br>

    <button onclick="checkSecondAnswer('osiris')">
      Osiris
    </button>
  `;
}

function checkSecondAnswer(answer) {
  if (answer === "ra") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD II RECOVERED</p>

      <h1>A Brighter Discovery</h1>

      <p class="subtitle">
        Correct. The sun belongs to Ra.
        <br><br>
        The archivist has added another note:
        <br><br>
        "Some people have a way of making
        even an ordinary day feel a little brighter."
        <br><br>
        Two records restored.
        Three remain.
      </p>

      <button onclick="openThirdRecord()">
        Continue Exploring
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">NOT QUITE</p>

      <h1>Consult the Scroll</h1>

      <p class="subtitle">
        Think of the great sun travelling across the sky.
        Which god does the scroll describe?
      </p>

      <button onclick="showSecondPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD III: THE FORGOTTEN TOMB
// ====================================

function openThirdRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD III — THE FORGOTTEN TOMB</p>

    <h1>Buried Secrets</h1>

    <p class="subtitle">
      Deep beneath an ancient landscape,
      an unopened tomb has been discovered.
      <br><br>
      Its walls are covered in symbols,
      maps and stories left behind by another age.
      <br><br>
      The archivist has left a question:
      <br><br>
      "What makes a discovery truly unforgettable?"
    </p>

    <button onclick="showThirdPuzzle()">
      Investigate the Tomb
    </button>
  `;
}

function showThirdPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE ARCHAEOLOGIST'S QUESTION</p>

    <h1>A Hidden Favourite</h1>

    <p class="subtitle">
      Sometimes, the most interesting discoveries
      are the ones you never expected to make.
      <br><br>
      What does the archivist value most?
    </p>

    <button onclick="checkThirdAnswer('gold')">
      Finding something valuable
    </button>
    <br><br>

    <button onclick="checkThirdAnswer('unexpected')">
      Finding something unexpectedly meaningful
    </button>
    <br><br>

    <button onclick="checkThirdAnswer('fame')">
      Becoming famous for the discovery
    </button>
  `;
}

function checkThirdAnswer(answer) {
  if (answer === "unexpected") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD III RECOVERED</p>

      <h1>The Unexpected</h1>

      <p class="subtitle">
        Correct.
        <br><br>
        The archivist has written:
        <br><br>
        "Not every favourite thing is something
        you went looking for.
        Sometimes, it simply finds its way into your story."
        <br><br>
        Three records restored.
        Two remain.
      </p>

      <button onclick="openFourthRecord()">
        Follow the Trail
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">THE TOMB REMAINS SEALED</p>

      <h1>Think Again</h1>

      <p class="subtitle">
        The archivist is not interested in gold or fame.
        Look for the meaning behind the discovery.
      </p>

      <button onclick="showThirdPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD IV: THE HUNTER'S JOURNAL
// ====================================

function openFourthRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD IV — THE HUNTER'S JOURNAL</p>

    <h1>Things That Go Bump</h1>

    <p class="subtitle">
      A hunter's journal has been recovered.
      Its pages contain strange creatures,
      forgotten legends and unusual investigations.
      <br><br>
      One particular entry has been underlined:
      <br><br>
      "Never investigate a creature
      without first learning its weakness."
    </p>

    <button onclick="showFourthPuzzle()">
      Open the Journal
    </button>
  `;
}

function showFourthPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">FIELD NOTES — CLASSIFIED</p>

    <h1>The Hunter's Rule</h1>

    <p class="subtitle">
      The archivist has discovered an unusual creature.
      Before confronting it, what should a good hunter do?
    </p>

    <button onclick="checkFourthAnswer('attack')">
      Attack immediately
    </button>
    <br><br>

    <button onclick="checkFourthAnswer('research')">
      Research its origins and weaknesses
    </button>
    <br><br>

    <button onclick="checkFourthAnswer('ignore')">
      Pretend it does not exist
    </button>
  `;
}

function checkFourthAnswer(answer) {
  if (answer === "research") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD IV RECOVERED</p>

      <h1>A Hunter's Patience</h1>

      <p class="subtitle">
        Correct. Research before action.
        <br><br>
        The archivist has added a rather suspicious note:
        <br><br>
        "A certain someone has mastered the art
        of disappearing for three to four business days
        before replying to a message.
        <br><br>
        Perhaps even hunters need a little patience."
        <br><br>
        Four records restored.
        One final record remains.
      </p>

      <button onclick="openFifthRecord()">
        Unlock the Final Record
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">DANGEROUS ASSUMPTION</p>

      <h1>Not So Fast</h1>

      <p class="subtitle">
        Every good investigation begins with research.
        The journal suggests looking for the creature's weakness.
      </p>

      <button onclick="showFourthPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD V: THE UNWRITTEN CHAPTER
// ====================================

function openFifthRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD V — THE UNWRITTEN CHAPTER</p>

    <h1>The Final Envelope</h1>

    <p class="subtitle">
      Four records have been restored.
      The archive is almost complete.
      <br><br>
      But the last document is different.
      There are no ancient symbols,
      no hidden tombs and no riddles.
      <br><br>
      Only an envelope, sealed by the archivist.
      <br><br>
      It has your name on it.
    </p>

    <button onclick="openFinalNote()">
      Open the Envelope
    </button>
  `;
}

// ====================================
// FINAL REVEAL: THE LETTER
// ====================================


function openFinalNote() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE LOST ARCHIVE — COMPLETE</p>

    <h1>A Note From the Archivist</h1>

    <div style="
      background: #e8dcc0;
      color: #302b24;
      padding: 30px 25px;
      margin: 25px 0;
      text-align: left;
      box-shadow: 0 5px 25px rgba(0,0,0,0.25);
      border: 1px solid #b99b6a;
      max-height: 55vh;
      overflow-y: auto;
    ">

      <p style="
        font-family: 'Cinzel', serif;
        font-size: 12px;
        letter-spacing: 2px;
        margin-bottom: 20px;
      ">
        TO YOU, DEAR EXPLORER
      </p>

      <p style="
        font-size: 19px;
        line-height: 1.8;
      ">
        Dear Ali <3,
        <br><br>

        Well, look at that. You made it to the end.
        <br><br>

        After all the mysteries, clues, forgotten places,
        and questionable directions, I suppose you deserve
        a little explanation from the person behind this archive.
        <br><br>

        I started putting this together because I wanted
        to make something you'd enjoy. Something with
        little references to things you like, a few
        familiar details, and perhaps some things hidden
        between the lines.
        <br><br>

        But I suppose there's a reason I put so much
        thought into it.
        <br><br>

        You see, I think you're a rather interesting
        person. And I don't mean that in the usual
        polite way people say it. I genuinely enjoy
        the way your mind works, the things you're
        interested in, the way you can turn an ordinary
        topic into an unexpectedly interesting conversation,
        and your particular sense of humour.
        <br><br>

        There's something nice about discovering how
        someone sees the world. The little things they
        notice, the things they're passionate about,
        the stories they enjoy, and all those details
        that make them different from everyone else.
        <br><br>

        I suppose I've found myself wanting to discover
        more of yours.
        <br><br>

        And somewhere along the way, our conversations
        became something I genuinely looked forward to.
        Not necessarily because we always had something
        important to discuss, but because sometimes
        talking to you was simply a nice part of my day.
        <br><br>

        I like the random discussions, the shared interests,
        the unexpected jokes, and even the conversations
        that somehow end up going in completely different
        directions than expected.
        <br><br>

        I also think you deserve to know that I admire
        certain things about you. Your curiosity,
        your interests, your individuality, and the
        way you can be unapologetically yourself.
        There are little things about a person that
        make them memorable, and I think you have
        quite a few of those.
        <br><br>

        Perhaps you don't always realise how you come
        across to other people, or how much a simple
        conversation can mean to someone. But I hope
        you never underestimate the good things you
        bring into the lives of the people around you.
        <br><br>

        And yes, I know this might sound a little
        sentimental coming from someone who has
        spent an unreasonable amount of time building
        a fictional archive. But some things are
        worth putting into words.
        <br><br>

        Thank you for being yourself. Thank you for
        the conversations, the laughs, and for letting
        me discover little parts of your world.
        <br><br>

        Somewhere along the way, you also helped me
        rediscover parts of myself. I started feeling
        more curious, enjoying the little things,
        and appreciating moments I might otherwise
        have overlooked.
        <br><br>

        I don't know whether you realise it, but
        getting to know you has been one of those
        unexpected experiences I'm genuinely glad
        I didn't miss.
        <br><br>

        I don't think every connection needs to be
        explained or given a particular name.
        Sometimes it's enough to appreciate someone
        for who they are, enjoy having them around,
        and quietly hope there will be more moments
        to share.
        <br><br>

        Although, there is still one mystery that
        the archive has failed to solve:
        <br><br>

        <strong>
          The legendary three-to-four-business-days
          reply schedule.
        </strong>
        <br><br>

        The investigation remains ongoing...(just kidding, i already understand why this schedule, so dw :).)
        <br><br>

        Jokes aside, I hope there are more conversations
        ahead of us. More things to discover, more
        ridiculous discussions, more shared interests,
        and perhaps a few more memories that neither
        of us will have expected to make.
        <br><br>

        I don't know what the next chapter holds.
        And honestly, I don't think I need to.
        I'd rather leave a little room for things
        to happen naturally.
        <br><br>

        So, if there's one thing I hope you remember
        from this little adventure, it's that
        sometimes people become special to us
        without ever intending to.
        <br><br>

        I'm really glad I got to know you :).
        <br><br>

        Until our next conversation (whenever that may be,
        and also, Happy New Year!! <3),
        <br><br>

        With warmth, admiration, and a little
        something the Archivist will leave unexplained (hehe),
        <br><br>

        <strong>
          The Archivist ♡
          <br>
          (also, I'm not a nerd nor a kid)
        </strong>
      </p>
    </div>

    <p class="footer-note">
      Some stories are worth continuing.
    </p>

    <button onclick="restartAdventure()">
      Revisit the Archive
    </button>
  `;
}


// ====================================
// RESTART
// ====================================

function restartAdventure() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">AN EXPLORER'S JOURNAL</p>

    <h1>The Lost Archive</h1>

    <p class="subtitle">
      Five forgotten records.
      Countless untold stories.
      One journey waiting to begin.
    </p>

    <button onclick="beginAdventure()">
      Begin Your Journey
    </button>

    <p class="footer-note">
      Some discoveries are worth the journey.
    </p>
  `;
}

// ====================================
// RESPONSIVE CANVAS
// ====================================

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

