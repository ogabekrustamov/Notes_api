
import { Request, Response } from 'express';
import { Note, CreateNoteInput, UpdateNoteInput } from '../types/note';

// Javascript array for the memory storage
let notes: Note[] = [];
let currentId: number = 1;


    // GET /notes - Get all notes with pagination and 
export const getAllNotes = (req: Request, res: Response): void => {
    let result = [...notes];
    
    // Search functionality
    const search = req.query.search as string;
    if (search) {
        const searchLower = search.toLowerCase();
        result = result.filter(note => 
            note.title.toLowerCase().includes(searchLower) ||
            note.content.toLowerCase().includes(searchLower)
            );
    }

    const totalNotes = result.length;

    // Pagination 
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    // Validate pagination parameters   ?search=meet&page=-1
    if (page < 1) {
        res.status(400).json({
            success: false,
            error: 'Page must be greater than 0.'
        });
        return;
    }

    if (limit < 1 || limit > 100) {
        res.status(400).json({
            success: false,
            error: 'Limit must be between 1 and 100.'
        });
        return;
    }

    // Calculate slice positions
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const totalPages = Math.ceil(totalNotes / limit);

    // Check if page exists
    if (page > totalPages && totalNotes > 0) {
        res.status(400).json({
            success: false,
            error: `Page ${page} does not exist. Total pages: ${totalPages}`
        });
        return;
    }

    const paginatedNotes = result.slice(startIndex, endIndex);

    res.status(200).json({
        success: true,
        data: paginatedNotes,
        pagination: {
            currentPage: page,
            totalPages: totalPages,
            totalNotes: totalNotes,
            limit: limit,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1
        },
        ...(search && { searchQuery: search })
    });
    };

    // GET /notes/:id - Get single note
    export const getNoteById = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
        res.status(400).json({
        success: false,
        error: 'Invalid ID format. ID must be a number.'
        });
        return;
    }

    const note = notes.find(n => n.id === id);

    if (!note) {
        res.status(404).json({
        success: false,
        error: `Note with ID ${id} not found.`
        });
        return;
    }

    res.status(200).json({
        success: true,
        data: note
    });
    };

    // POST /notes - Create new note
    export const createNote = (req: Request, res: Response): void => {
    const { title, content }: CreateNoteInput = req.body;

    // Validation
    if (!title || !content) {
        res.status(400).json({
        success: false,
        error: 'Title and content are required.'
        });
        return;
    }

    if (typeof title !== 'string' || typeof content !== 'string') {
        res.status(400).json({
        success: false,
        error: 'Title and content must be strings.'
        });
        return;
    }

    if (title.trim().length === 0 || content.trim().length === 0) {
        res.status(400).json({
        success: false,
        error: 'Title and content cannot be empty.'
        });
        return;
    }

    const newNote: Note = {
        id: currentId++,
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date(),
        updatedAt: new Date()
    };

    notes.push(newNote);

    res.status(201).json({
        success: true,
        message: 'Note created successfully.',
        data: newNote
    });
    };

    // PUT /notes/:id - Update note
    export const updateNote = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
        res.status(400).json({
        success: false,
        error: 'Invalid ID format. ID must be a number.'
        });
        return;
    }

    const noteIndex = notes.findIndex(n => n.id === id);

    if (noteIndex === -1) {
        res.status(404).json({
        success: false,
        error: `Note with ID ${id} not found.`
        });
        return;
    }

    const { title, content }: UpdateNoteInput = req.body;

    // Check if at least one field is provided
    if (!title && !content) {
        res.status(400).json({
        success: false,
        error: 'At least one field (title or content) is required to update.'
        });
        return;
    }

    // Validate types if provided
    if (title !== undefined && typeof title !== 'string') {
        res.status(400).json({
        success: false,
        error: 'Title must be a string.'
        });
        return;
    }

    if (content !== undefined && typeof content !== 'string') {
        res.status(400).json({
        success: false,
        error: 'Content must be a string.'
        });
        return;
    }

    // Update the note
    const existingNote = notes[noteIndex];
    
    notes[noteIndex] = {
        ...existingNote,
        title: title ? title.trim() : existingNote.title,
        content: content ? content.trim() : existingNote.content,
        updatedAt: new Date()
    };

    res.status(200).json({
        success: true,
        message: 'Note updated successfully.',
        data: notes[noteIndex]
    });
    };

    // DELETE /notes/:id - Delete note
    export const deleteNote = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
        res.status(400).json({
        success: false,
        error: 'Invalid ID format. ID must be a number.'
        });
        return;
    }

    const noteIndex = notes.findIndex(n => n.id === id);

    if (noteIndex === -1) {
        res.status(404).json({
        success: false,
        error: `Note with ID ${id} not found.`
        });
        return;
    }

    const deletedNote = notes.splice(noteIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully.',
        data: deletedNote
    });
    };


    