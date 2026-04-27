interface IUsuario {
    nome: string,
    cargo: string,
}

export class Usuario implements IUsuario {
    constructor(public nome: string,
        public cargo: string) { }


}