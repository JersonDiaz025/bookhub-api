import axios from "axios";

export class SummaryService {
  async getSummary(title: string, description: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return `Resumen automático: "${title}" trata sobre ${description.slice(0, 60)}...`;
  }
}