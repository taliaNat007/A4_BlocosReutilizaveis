# Registro de Entregas

Projeto didático em Node.js que demonstra hash SHA-256, encadeamento de blocos e validação da cadeia.

## Arquivos
- `bloco.js`: classe Bloco e cálculo do hash.
- `blockchain.js`: criação da cadeia, inclusão de entregas e validação.
- `principal.js`: execução dos testes e impressão da cadeia.

## Como executar
Abra o terminal nesta pasta e execute:

```bash
node principal.js
```

O projeto utiliza apenas módulos nativos do Node.js. Não é necessário executar `npm install`.

## Observação
A implementação é didática: demonstra detecção de alterações nos dados, mas não implementa consenso distribuído nem proteção contra um agente que possa recalcular toda a cadeia.

## Autor
Natália da Silva Fernandes
