import React, { useState } from 'react';
import ClientesPage from './pages/ClientesPage';
import AgendaPage from './pages/Agenda'; // Garanta que o nome do arquivo seja Agenda.js

export default function App() {
  // Estado que controla qual tela está aparecendo (começa na 'Clientes')
  const [telaAtual, setTelaAtual] = useState('Clientes');

  // Renderização Condicional
  if (telaAtual === 'Agenda') {
    // Passamos a função de mudar de tela como propriedade (prop)
    return <AgendaPage mudarTela={setTelaAtual} />;
  }

  // Se não for Agenda, mostra Clientes por padrão
  return <ClientesPage mudarTela={setTelaAtual} />;
}