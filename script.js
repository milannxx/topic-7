//Створити масив з трьох чисел. Змінити значення другого елемента масиву на 10.
const numbers = [1, 2, 3]
numbers[1] = 10
console.log(numbers)

//Створити масив із трьох рядків. Додати до масиву ще одну рядків.
const lines = ['apple', 'kiwi', 'orange']
lines[3] = 'grape'
console.log(lines)

//Створити скрипт який поверне суму всіх чисел в масиві.
const nums = [7, 9, 12, 3]
let sum = 0

for(const num of nums) {
    sum += num
}

console.log(sum)

//Створити масив з 5-ти чисел. Вивести на екран всі елементи масиву за допомогою циклу for.
const elements = [1, 2, 3, 4, 5]

for (const element of elements) {
    console.log(element)
}

//Створити масив із 5-ти рядків. Вивести на екран кожен рядокз масиву, який містить більше 5-ти символів.
const objects = ['dog', 'cat', 'crocodile', 'elephant', 'tiger']

for (const object of objects) {
    if (object.length > 5) {
        console.log(object)
    }
}

//Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let max = 0
for (const item of items) {
    if (item > max) {
        max = item
    }
}
console.log(max)

//Створити масив з 10-ти чисел. Знайти всі парні числа в масиві та вивести їх на екран.
const things = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (const thing of things) {
    if (thing % 2 === 0) {
        console.log(thing)
    }
}