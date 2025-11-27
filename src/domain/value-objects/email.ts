export class Email {
    private constructor(private readonly value: string) {}
  
    static create(email: string) {
      if (!email) throw new Error("Email é obrigatório");
  
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
      if (!emailRegex.test(email)) {
        throw new Error("Formato de email inválido");
      }
  
      return new Email(email.toLowerCase());
    }
  
    getValue() {
      return this.value;
    }
  }
  