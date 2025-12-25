

// API Base URL
const API_URL = 'http://localhost:3000';

// State
let currentPage = 1;
let currentSearch = '';
let editingNoteId = null;
let deletingNoteId = null;
const limit = 5;

// DOM Elements
const notesList = document.getElementById('notesList');
const pagination = document.getElementById('pagination');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const addNoteBtn = document.getElementById('addNoteBtn');
const modal = document.getElementById('modal');
const deleteModal = document.getElementById('deleteModal');
const modalTitle = document.getElementById('modalTitle');
const noteForm = document.getElementById('noteForm');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const toast = document.getElementById('toast');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  fetchNotes();
  setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
  searchBtn.addEventListener('click', handleSearch);
  clearSearchBtn.addEventListener('click', clearSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
  
  addNoteBtn.addEventListener('click', openAddModal);
  closeModal.addEventListener('click', closeNoteModal);
  cancelBtn.addEventListener('click', closeNoteModal);
  noteForm.addEventListener('submit', handleSubmit);
  
  cancelDeleteBtn.addEventListener('click', closeDeleteModal);
  confirmDeleteBtn.addEventListener('click', handleDelete);
  
  // Close modals on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeNoteModal();
  });
  deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) closeDeleteModal();
  });
}

// Fetch Notes
async function fetchNotes() {
  try {
    notesList.innerHTML = '<div class="loading">Loading notes...</div>';
    
    let url = `${API_URL}/notes?page=${currentPage}&limit=${limit}`;
    if (currentSearch) {
      url += `&search=${encodeURIComponent(currentSearch)}`;
    }
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.success) {
      renderNotes(data.data);
      renderPagination(data.pagination);
    } else {
      showToast(data.error, 'error');
    }
  } catch (error) {
    notesList.innerHTML = '<div class="empty-state"><h3>Error loading notes</h3><p>Please make sure the server is running.</p></div>';
    showToast('Failed to connect to server', 'error');
  }
}

// Render Notes
function renderNotes(notes) {
  if (notes.length === 0) {
    notesList.innerHTML = `
      <div class="empty-state">
        <h3>No notes found</h3>
        <p>${currentSearch ? 'Try a different search term' : 'Click "Add Note" to create your first note'}</p>
      </div>
    `;
    return;
  }
  
  notesList.innerHTML = notes.map(note => `
    <div class="note-card" data-id="${note.id}">
      <div class="note-header">
        <h3 class="note-title">${escapeHtml(note.title)}</h3>
        <div class="note-actions">
          <button class="edit-btn" onclick="openEditModal(${note.id})">Edit</button>
          <button class="delete-btn" onclick="openDeleteModal(${note.id})">Delete</button>
        </div>
      </div>
      <p class="note-content">${escapeHtml(note.content)}</p>
      <div class="note-meta">
        <span>Created: ${formatDate(note.createdAt)}</span>
        <span>Updated: ${formatDate(note.updatedAt)}</span>
      </div>
    </div>
  `).join('');
}

// Render Pagination
function renderPagination(paginationData) {
  if (paginationData.totalPages <= 1) {
    pagination.innerHTML = '';
    return;
  }
  
  pagination.innerHTML = `
    <button 
      onclick="goToPage(${currentPage - 1})" 
      ${!paginationData.hasPreviousPage ? 'disabled' : ''}
    >
      ← Previous
    </button>
    <span>Page ${paginationData.currentPage} of ${paginationData.totalPages}</span>
    <button 
      onclick="goToPage(${currentPage + 1})" 
      ${!paginationData.hasNextPage ? 'disabled' : ''}
    >
      Next →
    </button>
  `;
}

// Page Navigation
function goToPage(page) {
  currentPage = page;
  fetchNotes();
}

// Search
function handleSearch() {
  currentSearch = searchInput.value.trim();
  currentPage = 1;
  fetchNotes();
}

function clearSearch() {
  searchInput.value = '';
  currentSearch = '';
  currentPage = 1;
  fetchNotes();
}

// Modal Functions
function openAddModal() {
  editingNoteId = null;
  modalTitle.textContent = 'Add Note';
  noteTitle.value = '';
  noteContent.value = '';
  modal.classList.remove('hidden');
  noteTitle.focus();
}

async function openEditModal(id) {
  try {
    const response = await fetch(`${API_URL}/notes/${id}`);
    const data = await response.json();
    
    if (data.success) {
      editingNoteId = id;
      modalTitle.textContent = 'Edit Note';
      noteTitle.value = data.data.title;
      noteContent.value = data.data.content;
      modal.classList.remove('hidden');
      noteTitle.focus();
    } else {
      showToast(data.error, 'error');
    }
  } catch (error) {
    showToast('Failed to load note', 'error');
  }
}

function closeNoteModal() {
  modal.classList.add('hidden');
  editingNoteId = null;
}

function openDeleteModal(id) {
  deletingNoteId = id;
  deleteModal.classList.remove('hidden');
}

function closeDeleteModal() {
  deleteModal.classList.add('hidden');
  deletingNoteId = null;
}

// Form Submit
async function handleSubmit(e) {
  e.preventDefault();
  
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();
  
  if (!title || !content) {
    showToast('Title and content are required', 'error');
    return;
  }
  
  try {
    const url = editingNoteId 
      ? `${API_URL}/notes/${editingNoteId}` 
      : `${API_URL}/notes`;
    
    const method = editingNoteId ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, content })
    });
    
    const data = await response.json();
    
    if (data.success) {
      showToast(data.message, 'success');
      closeNoteModal();
      fetchNotes();
    } else {
      showToast(data.error, 'error');
    }
  } catch (error) {
    showToast('Failed to save note', 'error');
  }
}

// Delete Note
async function handleDelete() {
  if (!deletingNoteId) return;
  
  try {
    const response = await fetch(`${API_URL}/notes/${deletingNoteId}`, {
      method: 'DELETE'
    });
    
    const data = await response.json();
    
    if (data.success) {
      showToast(data.message, 'success');
      closeDeleteModal();
      fetchNotes();
    } else {
      showToast(data.error, 'error');
    }
  } catch (error) {
    showToast('Failed to delete note', 'error');
  }
}

// Toast Notification
function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Utility Functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}