"use strict";



/**
 * Função que calcula um intervalo de tempo entre a data atual e a data 
 * passada como parâmetro
 * 
 * @param {Date} data: Data que será comparada com a data de hoje
 *                     para calcular o intervalo de tempo 
 * 
 * @returns Intervalo em número de dias
 */
function calcularIntervaloEmDias( data ) {

    if( data == "" ) { return 0; }

    // Data passada como parâmetro da função
    const dataReferencia = data;
    dataReferencia.setHours( 0 );
    dataReferencia.setMinutes( 0 );
    dataReferencia.setSeconds( 0 );
    dataReferencia.setMilliseconds( 0 );    
    //console.log( "    * data: " + dataReferencia );

    // Data de hoje
    const hoje = new Date();
    hoje.setHours( 0 );
    hoje.setMinutes( 0 );
    hoje.setSeconds( 0 );
    hoje.setMilliseconds( 0 );
    //console.log( "    * hoje: " + hoje );

    // Intervalo
    let intervaloEmMilisegundos = dataReferencia.getTime() - hoje.getTime();
    let intervaloEmDias = intervaloEmMilisegundos / (1000 * 60 * 60 * 24);

    // Retorna o intervalo de tempo inteiro em dias
    return Math.floor( intervaloEmDias );

} // Fim da função calcularIntervaloEmDias



/**
 * Função que recebe um String representando uma data no formato PT-BR
 * e retorna um objeto do tipo Date
 * 
 * @param {String} data_str: String representando uma data no formato PT-BR
 * 
 * @returns Objeto Date contendo a data passada como parâmetro
 */
function formatarData( data_str ) {

  let token = data_str.split("/");
  let dia = token[0];
  let mes = parseInt(token[1]) - 1; 
  let ano = token[2]; 

  //console.log( "Dia: " + dia );  
  //console.log( "Mês: " + mes );
  //console.log( "Ano: " + ano );  

  return new Date( ano, mes, dia );

} // Fim da função formatarData




/** 
 *  ###########
 *    TESTES
 *  ###########
 */



// Função para testar a função calcularIntervaloEmDias
function testeCalcularIntervaloEmDias() {

  let dataTeste = "30/12/2026";
  let dataFormatada = formatarData(dataTeste);
  console.log( "Data Formatada: " + dataFormatada );

  let intevalo = calcularIntervaloEmDias( dataFormatada );
  console.log( "Intervalo: " + intevalo );

} // Fim da função testeCalcularIntervaloEmDias




