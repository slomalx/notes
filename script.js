'use strict';

const textarea = document.getElementById('textarea');
const addButton = document.querySelector('.add');
const deleteButton = document.querySelector('.delete');
const linkField = document.querySelector('.links');


let notes = [];
let currentNoteId = null;

// Загрузка из localStorage
function loadNotes() {
    const stored = localStorage.getItem('notes');
    if (stored) {
        try {
            notes = JSON.parse(stored);
        } catch (e) {
            notes = [];
        }
    } else {
        notes = [];
    }
}

// Сохранение в localStorage
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Отображение ссылок
function renderLinks() {
    linkField.innerHTML = '';
    notes.forEach(note => {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = note.text.length > 20 ? note.text.slice(0, 20) + '...' : note.text;
        link.dataset.id = note.id;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            loadNote(note.id);
        });
        linkField.appendChild(link);
        // Можно добавить разделитель
        linkField.appendChild(document.createTextNode(' '));
    });
}

// Загрузка заметки по id
function loadNote(id) {
    const note = notes.find(n => n.id === id);
    if (note) {
        textarea.value = note.text;
        currentNoteId = id;
    }
}

// Добавление новой заметки
function addNote() {
    const text = textarea.value.trim();
    if (text === '') {
        alert('Введите текст');
        return;
    }
    const newNote = {
        id: Date.now(),
        text: text
    };
    notes.push(newNote);
    saveNotes();
    renderLinks();
    // Очищаем textarea после добавления? Можно оставить для удобства, но лучше очистить.
    textarea.value = '';
    currentNoteId = null; // сбросить текущую заметку, так как она не загружена
}

// Удаление текущей заметки
function deleteNote() {
    if (currentNoteId === null) {
        alert('Нет выбранной заметки для удаления');
        return;
    }
    // Удаляем из массива
    notes = notes.filter(n => n.id !== currentNoteId);
    saveNotes();
    renderLinks();
    textarea.value = '';
    currentNoteId = null;
}

// Инициализация
loadNotes();
renderLinks();

// Обработчики событий
addButton.addEventListener('click', addNote);
deleteButton.addEventListener('click', deleteNote);