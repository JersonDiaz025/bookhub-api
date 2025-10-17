import { Book } from "../../domain/entities/Book";

export class BookRepository {
  private books: Book[] = [];
  private idCounter = 1;

  async create(book: Book): Promise<Book> {
    const newBook = { ...book, id: this.idCounter++ };
    this.books.push(newBook);
    return newBook;
  }

  async findAll(): Promise<Book[]> {
    return this.books;
  }

  async findById(id: number): Promise<Book | undefined> {
    return this.books.find((b) => b.id === id);
  }
}