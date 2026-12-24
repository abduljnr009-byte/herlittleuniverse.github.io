// MEMORIES

const memories = [
    {
        title: "First Sight",
        message: `
            <p>It was a Tuesday afternoon, or somewhere around that time.
            Daniel and I were talking about the people sitting around us
            when I noticed someone pretty beside me. I pointed you out to
            him, and he suggested I go ask for your name.</p>

            <p>I was a little shy at first, but I decided to go for it.
            So, I walked up to you and got your name.</p>

            <p>After that, I kept looking for chances to talk to you again.
            Unfortunately, it seemed like you had already forgotten our
            first interaction.</p>

            <p>And that's how it all started.</p>
        `
    },

    {
        title: "Primary School Water Glue",
        message: `
            <p>After some past experiences that didn't go too well,
            I had started to distance myself from people and didn't
            really feel appreciated. But then you came along and
            made things feel different.</p>

            <p>You're a good gist partner, easy to talk to, and
            genuinely interesting. Somehow, our conversations just
            kept getting better, and we started getting closer.</p>

            <p>I guess that's when I began to appreciate having
            you around.</p>
        `
    },

    {
        title: "Alteco Super Glue",
        message: `
            <p>Somewhere along the way, we got even closer.
            Close enough to start doing all that lovey-dovey stuff 😂.</p>

            <p>And now, I think you're the only reachable close friend
            I have right now (I really need to make more friends,
            just in case 😭).</p>

            <p>Who knows, we could even end up being more than friends 🌝.</p>
        `
    }
];


// SECRET CODES

const secretCodes = {
    "Y7OI9": {
        title: "Numero Uno ♡",
        message: `
            <p>I really appreciate all the time you've spent with me,
            Billi. Every gist, every laugh and every little moment
            means a lot to me.</p>

            <p>Honestly, no female friend has ever made me enjoy
            their company this much. You've made our friendship
            something I genuinely value, and I'm grateful for that.</p>

            <p>Thank you for always making time for me.
            I don't take it for granted. ♡</p>
        `,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfunc5rwM9epnTMwpOk5t-K5wC9HMpgxZA6Vx22vp0ew&s=10"
    },

    "PBP5Z": {
        title: "Intriguing Psychopath 🌝",
        message: `
            <p>You're a very interesting "psychopath" 😂.
            Very cunning, always up to something, and somehow
            you never run out of things to say.</p>

            <p>There's always something new with you, and honestly,
            I never get bored around you. You can be unpredictable
            sometimes, but that's part of what makes talking to you
            so interesting.</p>

            <p>I genuinely enjoy your personality, your random thoughts
            and the way you always have something to add to a conversation.
            Never a dull moment with you 😂.</p>
        `,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLepxa8pwJX5qTBlKpeJmtcLhcCVgrRzbahHgPEwtsAQ&s=10"
    },

    "V+U7/": {
        title: "tnx for trolerating",
        message: `
            <p>Thanks for putting up with me, Billi 😂.
            I know I'm very annoying and rude sometimes,
            I know thatttt 😭. But you still manage to deal
            with my nonsense, and I genuinely appreciate it.</p>

            <p>I hope you know I don't mean to make things difficult.
            Thanks for being patient with me, even when I'm being
            a handful. 😂</p>
        `,
        image: "https://images.pexels.com/photos/38841752/pexels-photo-38841752.jpeg"
    },

    "OEGD)": {
        title: "can i say youre pretty?",
        message: `
            <p>This is self-explanatory 😂.
            Just look at your mirror and your phone gallery.
            I don't think I need to explain any further. 😭</p>
        `,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7HY8xffsvW_mvjEyydfqroCfYAtZ-OP2u3rfL7pl_TQ&s=10"
    },

    "BILKISU": {
        title: "im that goooddddd",
        message: `
            <p>Okay, just wanted to remind you that I'm actually too good 😂.
            I mean, look at all these surprises. You should be grateful
            to have someone this creative in your life 😭.</p>

            <p>I have to give myself some credit. I'm simply that guy,
            and I have every right to feel myself. 😂🌝</p>
        `,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuYm5crqMCzgS1ZEV2hBl4TshJSGcl2henxg2ih0EUKg&s=10"
    }
};


// OPEN MEMORY POPUP

function openMemory(index) {
    const memory = memories[index];

    showModal(
        "A LITTLE MEMORY",
        memory.title,
        memory.message,
        ""
    );
}


// CHECK SECRET CODE

function checkCode() {
    const input = document.getElementById("secretInput");
    const feedback = document.getElementById("codeFeedback");

    const code = input.value.trim().toUpperCase();

    if (code === "") {
        feedback.textContent = "You need to enter a code first 😂";
        feedback.style.color = "#E8BFCB";
        return;
    }

    const secret = secretCodes[code];

    if (secret) {
        feedback.textContent = "";

        showModal(
            "SECRET MESSAGE UNLOCKED 🔓",
            secret.title,
            secret.message,
            secret.image
        );

        input.value = "";
    } else {
        feedback.textContent = "Wrong code! Try again 😭";
        feedback.style.color = "#E8BFCB";
    }
}


// SHOW POPUP

function showModal(label, title, message, image) {
    const modal = document.getElementById("modal");
    const modalLabel = document.getElementById("modalLabel");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");
    const modalImage = document.getElementById("modalImage");

    modalLabel.textContent = label;
    modalTitle.textContent = title;
    modalMessage.innerHTML = message;

    if (image) {
        modalImage.src = image;
        modalImage.style.display = "block";

        modalImage.onerror = function() {
            this.style.display = "none";
        };
    } else {
        modalImage.removeAttribute("src");
        modalImage.style.display = "none";
    }

    modal.classList.add("show");
}


// CLOSE POPUP

function closeModal() {
    document.getElementById("modal").classList.remove("show");
}


// CLOSE WHEN CLICKING OUTSIDE THE POPUP

document.getElementById("modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});


// ALLOW ENTER TO SUBMIT A SECRET CODE

document.getElementById("secretInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkCode();
    }
});