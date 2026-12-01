const imagesDiv = document.getElementById('images')
const wrongText = document.getElementById('wrong')
let selectedBoxes = []

for (let i = 0; i < 16; i++) {
	let canvaswrapper = document.createElement('div')
	canvaswrapper.classList.add('canvasWrapper')
	imagesDiv.appendChild(canvaswrapper)
	let canvas = document.createElement('canvas')
	canvas.id = 'c' + i
	canvas.width = 380 / 4
	canvas.height = 380 / 4
	canvaswrapper.appendChild(canvas)

	canvaswrapper.addEventListener('click', () => {
		wrongText.classList.add('hidden')
		canvaswrapper.classList.toggle('selected')

		if (selectedBoxes.includes(i)) {
			selectedBoxes = selectedBoxes.filter(x => x !== i)
		} else {
			selectedBoxes.push(i)
		}

		updateButton()
	})
}

function updateButton() {
	if (selectedBoxes.length > 0 || secondSkip == true) {
		imgButton.innerHTML = 'WERYFIKUJ'
		skip = false
	} else {
		imgButton.innerHTML = 'SKIP'
		skip = true
	}
}

let previousCaptcha = null

const bali = new Image()
bali.src = 'img/bali.png'

const gdziewaldo = new Image()
gdziewaldo.src = 'img/gdziewaldo.jpeg'

const trasa = new Image()
trasa.src = 'img/trasa.png'

const czajka = new Image()
czajka.src = 'img/czajka.jpg'

const cword = new Image()
cword.src = 'img/c-word.png'

const pedal = new Image()
pedal.src = 'img/cwel.jpeg'

const captchas = [
	{
		txt1: 'Zaznacz wszystkie kwadraty na których widzisz',
		txt2: 'Furasa',
		img: bali,
		correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
	},
	{
		txt1: 'Znajdź',
		txt2: 'Waldo',
		img: gdziewaldo,
		correct: [1],
	},
	{
		txt1: 'Znajdź',
		txt2: 'trase',
		img: trasa,
		correct: [2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
	},
	{
		txt1: 'Zaznacz wszystkie kwadraty na których widzisz',
		txt2: 'Cwela',
		img: czajka,
		correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
	},
	{
		txt1: 'Zaznacz wszystkie kwadraty na których widzisz',
		txt2: 'CWELA',
		img: cword,
		correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
	},
	{
		txt1: 'Zaznacz wszystkie kwadraty na których widzisz',
		txt2: 'CWELA',
		img: pedal,
		correct: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
	},
]

function fillImages(what) {
	let img = captchas[what].img
	const tileCols = 4
	const tileRows = 4

	const tileWidth = img.naturalWidth / tileCols
	const tileHeight = img.naturalHeight / tileRows

	for (let i = 0; i < 16; i++) {
		let c = document.getElementById('c' + i)
		let ctx = c.getContext('2d')

		let col = i % tileCols
		let row = Math.floor(i / tileCols)

		// Crop from source image
		let sx = col * tileWidth
		let sy = row * tileHeight
		ctx.clearRect(0, 0, c.width, c.height)
		ctx.drawImage(
			img,
			sx,
			sy,
			tileWidth,
			tileHeight, // source crop
			0,
			0,
			c.width,
			c.height // destination size
		)
	}
}

bali.onload = function () {
	fillText(0)
	fillImages(0)
	previousCaptcha = 0
}

const checkboxContainer = document.getElementById('captchaContainer')
const checkbox = document.getElementById('captcha')
const loading = document.getElementById('loading')
const done = document.getElementById('done')
const imagesCaptcha = document.getElementById('images-captcha')

checkbox.addEventListener('click', e => {
	e.preventDefault()

	checkbox.classList.add('hidden')
	loading.classList.remove('hidden')
	imagesCaptcha.classList.remove('hidden')
	setTimeout(() => {
		imagesCaptcha.style.opacity = 1
	}, 1)
})

function scroll() {
	const b1 = document.getElementById('b1')
	const b2 = document.getElementById('b2')

	let imgOffset = -checkboxContainer.getBoundingClientRect().top + checkboxContainer.getBoundingClientRect().top * 0.1
	if (imgOffset < -480) {
		imgOffset = -480
	} else if (imgOffset > -55) {
		imgOffset = -55
	}

	imagesCaptcha.style.top = imgOffset + 'px'

	let bOffset = -imgOffset + 25

	b1.style.top = bOffset + 'px'
	b2.style.top = bOffset + 'px'
}

document.addEventListener('scroll', () => {
	scroll()
})

scroll()

const imgButton = document.getElementById('imgButton')
let skip = true
let secondSkip = false

imgButton.addEventListener('click', () => {
	if (skip && secondSkip == false) {
		skipCaptcha()
		secondSkip = true
		updateButton()
	} else {
		if (selectedBoxes.length == 0) {
            showWrong("Proszę, zaznacz przynajmniej 1 kwadrat")
		} else {
			if (selectedBoxes.sort().toString() == captchas[previousCaptcha].correct.sort().toString()) {
				imagesCaptcha.style.opacity = 0
				setTimeout(() => {
					imagesCaptcha.classList.add('hidden')
					loading.classList.add('hidden')
					done.classList.remove('hidden')
				}, 1000)
			} else {
				selectedBoxes = []
				document.querySelectorAll('.selected').forEach(e => {
					e.style.transition = 'none'
					e.classList.remove('selected')
					setTimeout(() => {
						e.style.transition = ''
					}, 1)
				})
                secondSkip = false
                updateButton()
                showWrong("Proszę, spróbuj ponownie")
				skipCaptcha()
			}
		}
	}
})

function random(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min
}

function fillText(what) {
	const txt1 = document.getElementById('txt1')
	const txt2 = document.getElementById('txt2')

	txt1.innerHTML = captchas[what].txt1
	txt2.innerHTML = captchas[what].txt2
}

function skipCaptcha() {
	let next = random(0, captchas.length - 1)
	if (next == captchas.length && next == previousCaptcha) {
		next--
	} else if ((next == 0 || next < captchas.length - 1) && next == previousCaptcha) {
		next++
	}
	fillImages(next)
	fillText(next)
	previousCaptcha = next
}

function showWrong(t) {
    wrongText.innerHTML = t
    wrongText.classList.remove('hidden')

}
