
    export interface Note {
        id: number;
        title: string;
        content: string;
        createdAt: Date;
        updatedAt: Date;
    }
    
    export interface CreateNoteInput {
        title: string;
        content: string;
    }
    
    export interface UpdateNoteInput {
        title?: string;
        content?: string;
    }