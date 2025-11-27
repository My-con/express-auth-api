export class Password {
    private constructor(private readonly value: string) {}
  
    static create(password: string) {
      if (!password) throw new Error("Senha é obrigatória");
  
      if (password.length < 8) {
        throw new Error("Senha deve ter pelo menos 8 caracteres");
      }

      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  
      if (!passwordRegex.test(password)) {
        throw new Error("Senha deve conter pelo menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial");
      }    
  
      return new Password(password.trim());
    }
  
    getValue() {
      return this.value;
    }
  }
  