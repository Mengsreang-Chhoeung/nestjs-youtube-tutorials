import { Injectable, NotFoundException } from '@nestjs/common';

export type Note = { id: number; ownerId: string; title: string; body: string };

@Injectable()
export class NotesService {
  private notes: Note[] = [
    { id: 1, ownerId: 'dara', title: 'Exam plan', body: 'Revise chapter 3' },
    { id: 2, ownerId: 'sokha', title: 'Diary', body: 'Private thoughts' },
  ];

  list(ownerId: string): Note[] {
    return this.notes.filter((note) => note.ownerId === ownerId);
  }

  find(id: number): Note {
    const note = this.notes.find((item) => item.id === id);
    if (!note) throw new NotFoundException('Note not found');
    return note;
  }

  create(ownerId: string, title: string, body: string): Note {
    const note = { id: this.notes.length + 1, ownerId, title, body };
    this.notes.push(note);
    return note;
  }

  update(id: number, changes: Partial<Note>): Note {
    return Object.assign(this.find(id), changes);
  }

  remove(id: number): void {
    this.find(id);
    this.notes = this.notes.filter((note) => note.id !== id);
  }
}
