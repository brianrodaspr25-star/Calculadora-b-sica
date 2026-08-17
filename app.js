const screen = document.getElementById('screen')
const keys = document.querySelector('.calculator-keys')

let currentInput = '0'
let previousInput = ''
let operation = null
let resetScreen = false

function updateScreen () {
    screen.value = currentInput
}

function appendNumber (number) {
    
    if (number === '.' && currentInput.includes('.')) return

    if (number === '.' && (currentInput === '0' || resetScreen)) {
        currentInput = '0.'
        resetScreen = false
        updateScreen()
        return
    }

    if (currentInput === '0' || resetScreen) {
        currentInput = number
        resetScreen = false
    } else {
        currentInput += number
    }
    updateScreen()
}

keys.addEventListener('click', (event) => {
    const target = event.target

    if (!target.matches('button')) return

    if (target.classList.contains('btn-number')) {
        appendNumber(target.textContent)
        return
    }

    if (target.classList.contains('btn-operator')) {
        chooseOperation(target.dataset.op)
        return
    }

    if (target.classList.contains('btn-equal')) {
        calculate()
        return
    }

    if (target.classList.contains('btn-clear')) {
        clearAll()
        return
    }
})

function chooseOperation (op) {

    if (currentInput === '') return

    if (resetScreen) {
        operation = op
        return
    }

    if (previousInput !== '') {
        calculate ()
    }

    operation = op

    previousInput = currentInput

    resetScreen = true
}

function calculate () {
    let result 

    const prev = parseFloat(previousInput)
    const current = parseFloat(currentInput)

    if (isNaN(prev) || isNaN(current) || !operation) return

    switch(operation) {
        case '+':
            result = prev + current
            break
        case '-':
            result = prev - current
            break
        case '*':
            result = prev * current
            break
        case '/':
            if (current === 0){
                alert('No se puede dividr entre 0')
                clearAll()
                return
            } 
            result = prev / current
            break
        default:
            return
    }

    currentInput = result.toString()
    operation = null
    previousInput = ''
    resetScreen = true

    updateScreen()
}

function clearAll () {
    currentInput = '0'
    previousInput = ''
    operation = null
    resetScreen = false
    updateScreen()
}

document.addEventListener('keydown', (event) => {
    const key = event.key

    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key)
        return
    }

    if (key === '+' || key === '-' || key === '*' || key === '/') {
        chooseOperation(key)
        return
    }

    if (key === 'Enter' || key === '=') {
        event.preventDefault()
        calculate()
        return
    }

    if (key === 'Escape' || key === 'Backspace') {
        clearAll()
        return
    }
})


