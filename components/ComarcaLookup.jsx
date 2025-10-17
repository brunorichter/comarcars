'use client';
import comarcas from '../public/comarcas_tjrs.json';
import { useState } from 'react';

const codigosComarcas = comarcas;

export default function ComarcaLookup() {
  const [codigo, setCodigo] = useState('');
  const [comarca, setComarca] = useState('');
  const [ano, setAno] = useState('');

  const handleChange = (e) => {
    const input = e.target.value;
    // Remove tudo que não é dígito
    const digitos = input.replace(/\D/g, '');
    
    // Limita a 17 dígitos
    const digitosLimitados = digitos.slice(0, 20);
    
    // Aplica a máscara: formato NNNNNNN-DD.AAAA.J.TR.OOOO
    let mascarado = digitosLimitados;

    if (digitosLimitados.length >= 20) {
      mascarado = mascarado.replace(/^(\d{20})(\d)/, '$1.$2'); //OOOO
    }
    if (digitosLimitados.length > 16) {
      mascarado = mascarado.replace(/^(\d{16})(\d)/, '$1.$2'); //TR
    }
    if (digitosLimitados.length > 14) {
      mascarado = mascarado.replace(/^(\d{14})(\d)/, '$1.$2'); //J
    }
    if (digitosLimitados.length > 13) {
      mascarado = mascarado.replace(/^(\d{13})(\d)/, '$1.$2'); //AAAA
    }
    if (digitosLimitados.length > 8) {
      mascarado = mascarado.replace(/^(\d{9})(\d)/, '$1.$2'); //DD
    }
    if (digitosLimitados.length > 6) {
      mascarado = mascarado.replace(/^(\d{7})(\d)/, '$1-$2'); // NNNNNNN
    }
    
    setCodigo(mascarado);
    
    // Para buscar a comarca, usa apenas os últimos 3 dígitos
    const codigoComarca = mascarado.slice(-3).padStart(3, '0');
    let ano = mascarado.slice(11, 15);
    if(digitosLimitados.length >= 13) {
      setAno(ano || 'Ano Inválido');
    } else {
      setAno('');
    }
    if (digitosLimitados.length >= 20) {
      console.log('Buscando pelo cod:',codigoComarca);
      setComarca(codigosComarcas[codigoComarca] || 'Código não encontrado');
    } else {
      setComarca('');
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Buscar Comarca por Código</h2>
      <input
        type="text"
        value={codigo}
        onChange={handleChange}
        placeholder="Digite o Nº processo"
        maxLength={25}
        style={{ 
          padding: '0.5rem', 
          fontSize: '1rem', 
          width: '450px',
          fontFamily: "'Exo 2', Arial, Helvetica, sans-serif"
        }}
      />
      <p><strong>Comarca:</strong> {comarca}</p>
      <p><strong>Ano:</strong> {ano}</p>
    </div>
  );
}
