import { Router } from "express";
import { BookRepository } from "../database/BookRepository";
import { BookService } from "../../application/services/BookService";
import { SummaryService } from "../microservices/SummaryService";

const router = Router();
const repo = new BookRepository();
const summary = new SummaryService();
const bookService = new BookService(repo, summary);

router.post("/", async (req, res) => {
  try {
    const book = await bookService.addBook(req.body);
    res.status(201).json(book);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (_, res) => {
  const books = await bookService.getAllBooks();
  res.json(books);
});

router.get("/:id/summary", async (req, res) => {
  try {
    const summary = await bookService.getBookSummary(Number(req.params.id));
    res.json({ summary });
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
});

export default router;