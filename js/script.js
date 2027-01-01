
const $ = selector => document.querySelector(selector);

// ==============================
// OPEN BIRTHDAY WEBSITE
// ==============================

const openButton = $('#open');
const welcome = $('#welcome');
const main = document.querySelector('main');

openButton.addEventListener('click', () => {
    main.hidden = false;
    document.body.classList.remove('locked');

    welcome.classList.add('gone');

    setTimeout(() => {
        welcome.hidden = true;
    }, 1000);

    window.scrollTo({ top: 0, behavior: 'smooth' });
    burst(25);
});

// ==============================
// PHOTOS AND MEMORIES
// ==============================

const MEMORIES = [
    {
        src: 'photos/1.jpg.jpeg',
       
    },
    {
        src: 'photos/2.jpg.jpeg',
        
    },
    {
        src: 'photos/3.jpg.jpeg',
        
    },
    {
        src: 'photos/4.jpg.jpeg',
       
    }
];

const KEY = 'vahab-memories';

let saved = { added: [], edits: {} };

try {
    saved = JSON.parse(localStorage.getItem(KEY)) || saved;
} catch (e) {
    console.log('Storage unavailable');
}

function save() {
    try {
        localStorage.setItem(KEY, JSON.stringify(saved));
    } catch (e) {
        const status = $('#status');
        if (status) {
            status.textContent = 'Storage is full. Please use the photos folder.';
        }
    }
}

function polaroid(memory, id, added) {
    const figure = document.createElement('figure');
    const picture = document.createElement('div');

    picture.className = 'pic';

    const img = new Image();
    img.alt = memory.caption || 'Birthday memory';

    img.onerror = () => {
        picture.textContent = 'Photo not found: ' + memory.src;
    };

    img.src = memory.src;
    picture.appendChild(img);

    const edit = saved.edits[id] || {};

    function createField(tag, name) {
        const element = document.createElement(tag);
        element.textContent = edit[name] || memory[name] || '';

        element.contentEditable = true;

        element.oninput = () => {
            saved.edits[id] ||= {};
            saved.edits[id][name] = element.textContent;
            save();
        };

        return element;
    }

    figure.append(
        picture,
        createField('figcaption', 'caption'),
        createField('small', 'date')
    );

    if (added) {
        const remove = document.createElement('button');
        remove.textContent = 'Remove';

        remove.onclick = () => {
            saved.added = saved.added.filter(item => item.id !== id);
            delete saved.edits[id];
            save();
            render();
        };

        figure.appendChild(remove);
    }

    return figure;
}

function render() {
    const gallery = $('#gallery');

    if (!gallery) return;

    gallery.replaceChildren(
        ...MEMORIES.map(memory =>
            polaroid(memory, memory.src, false)
        ),
        ...saved.added.map(memory =>
            polaroid(memory, memory.id, true)
        )
    );
}

render();

// Optional photo upload, if you add an input with id="upload".
const upload = $('#upload');

if (upload) {
    upload.addEventListener('change', event => {
        [...event.target.files].forEach(file => {
            const url = URL.createObjectURL(file);
            const img = new Image();

            img.onload = () => {
                const scale = Math.min(
                    1,
                    700 / Math.max(img.width, img.height)
                );

                const canvas = document.createElement('canvas');
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                canvas.getContext('2d').drawImage(
                    img, 0, 0, canvas.width, canvas.height
                );

                saved.added.push({
                    id: Date.now() + Math.random().toString(36),
                    src: canvas.toDataURL('image/jpeg', 0.8),
                    caption: 'Our memory',
                    date: new Date().toLocaleDateString()
                });

                URL.revokeObjectURL(url);
                render();
                save();
            };

            img.onerror = () => {
                const status = $('#status');
                if (status) status.textContent = 'Could not open ' + file.name;
                URL.revokeObjectURL(url);
            };

            img.src = url;
        });

        event.target.value = '';
    });
}

// ==============================
// FLOATING HEARTS
// ==============================

function heart() {
    const container = $('#hearts');
    if (!container) return;

    const h = document.createElement('span');

    h.className = 'heart';
    h.textContent = '♥';
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = 12 + Math.random() * 22 + 'px';
    h.style.animationDuration = 5 + Math.random() * 5 + 's';

    container.appendChild(h);

    setTimeout(() => h.remove(), 10000);
}

setInterval(heart, 900);

function burst(number) {
    for (let i = 0; i < number; i++) {
        setTimeout(heart, i * 50);
    }
}

// ==============================
// FLIPPING NOTES
// ==============================

document.querySelectorAll('.note').forEach(note => {
    const front = note.textContent;

    note.addEventListener('click', () => {
        const flipped = note.classList.toggle('flipped');
        note.textContent = flipped ? note.dataset.back : front;
    });
});

// ==============================
// SECRET LETTER
// ==============================

$('#envelope').addEventListener('click', () => {
    const envelope = $('#envelope');
    const letter = $('#letterText');

    const isOpen = envelope.classList.toggle('open');

    envelope.setAttribute('aria-expanded', isOpen);
    letter.hidden = !isOpen;

    $('.to').textContent = isOpen
        ? 'Tap to close.'
        : 'For Vahab. Tap to open.';
});

// ==============================
// BIRTHDAY CAKE
// ==============================

$('#cake').addEventListener('click', () => {
    $('#cake').classList.add('out');

    $('#wish').textContent = 'Happy 20th, Vahab!';

    $('#quote').hidden = false;
    $('#replay').hidden = false;

    burst(80);
});


