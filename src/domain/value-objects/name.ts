export class Name {
    private constructor(private readonly value: string) {}
  
    static create(name: string) {
      if (!name) throw new Error("Nome é obrigatório");
  
      if (name.length < 3) {
        throw new Error("O nome deve ter pelo menos 3 caracteres");
      }
  
      return new Name(name.trim());
    }
  
    getValue() {
      return this.value;
    }
  }
  