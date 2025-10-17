import { Book } from "../../domain/entities/Book";
import { BookRepository } from "../../infrastructure/database/BookRepository";
import { SummaryService } from "../../infrastructure/microservices/SummaryService";

export class BookService {
  private repo: BookRepository;
  private summaryService: SummaryService;

  constructor(repo: BookRepository, summaryService: SummaryService) {
    this.repo = repo;
    this.summaryService = summaryService;
  }

  async addBook(data: Book) {
    if (!data.title || !data.author || !data.description) {
      throw new Error("El título, autor y descripción son obligatorios");
    }
    return this.repo.create(data);
  }

  async getAllBooks() {
    return this.repo.findAll();
  }

  async getBookSummary(id: number): Promise<string> {
    const book = await this.repo.findById(id);
    if (!book) throw new Error("Libro no encontrado");
    return this.summaryService.getSummary(book.title, book.description);
  }
}