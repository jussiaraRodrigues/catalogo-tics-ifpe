import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MenuController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  // Matrizes que vão guardar as ferramentas
  ferramentasCompletas: any[] = [];
  ferramentasFiltradas: any[] = [];
  
  // Controladores de estado da tela
  categoriaAtual: string = '';
  mostrarBoasVindas: boolean = true;
  mostrarCreditos: boolean = false;

  constructor(
    private http: HttpClient, 
    private menu: MenuController
  ) {}

  ngOnInit() {
    this.carregarDados();
  }

  // Busca o arquivo JSON que você colocou na pasta assets
  carregarDados() {
    this.http.get<any[]>('assets/ferramentas.json').subscribe({
      next: (dados) => {
        this.ferramentasCompletas = dados;
        console.log('Dados carregados com sucesso!', dados);
      },
      error: (erro) => {
        console.error('Erro ao carregar o arquivo ferramentas.json:', erro);
      }
    });
  }

  // Função chamada ao clicar em uma categoria no menu lateral
  filtrarPorCategoria(categoria: string) {
    this.mostrarBoasVindas = false;
    this.mostrarCreditos = false;
    this.categoriaAtual = categoria;
    
    // FILTRO INTELIGENTE: Busca por aproximação de texto para evitar erros entre HTML e JSON
    this.ferramentasFiltradas = this.ferramentasCompletas.filter(item => {
      if (!item.categoria) return false;
      
      const catJSON = item.categoria.toLowerCase().trim();
      const catBotao = categoria.toLowerCase().trim();
      
      // Retorna verdadeiro se o texto de um estiver contido no outro
      return catJSON.includes(catBotao) || catBotao.includes(catJSON);
    });
    
    console.log(`Filtro por categoria aplicado: "${categoria}". Encontrados:`, this.ferramentasFiltradas);
    this.menu.close(); // Fecha o menu lateral automaticamente
  }

  // Função chamada a cada letra digitada na barra de pesquisa
  filtrarPorTexto(event: any) {
    const termo = event.target.value ? event.target.value.toLowerCase() : '';
    
    if (termo.trim() === '') {
      if (this.categoriaAtual && !this.mostrarCreditos) {
        this.filtrarPorCategoria(this.categoriaAtual);
      } else {
        this.irParaHome();
      }
      return;
    }

    this.mostrarBoasVindas = false;
    this.mostrarCreditos = false;

    this.ferramentasFiltradas = this.ferramentasCompletas.filter(item => {
      const noNome = item.nome ? item.nome.toLowerCase().includes(termo) : false;
      const naDescricao = item.descricao ? item.descricao.toLowerCase().includes(termo) : false;
      const naCategoria = item.categoria ? item.categoria.toLowerCase().includes(termo) : false;
      const noValor = item.valor ? item.valor.toLowerCase().includes(termo) : false;
      const nasTags = item.tags ? item.tags.some((tag: string) => tag.toLowerCase().includes(termo)) : false;
      
      return noNome || naDescricao || naCategoria || noValor || nasTags;
    });
  }

  // Função para quando o professor clicar em um balão de Tag ou Valor
  filtrarPorTag(tag: string) {
    this.mostrarBoasVindas = false;
    this.mostrarCreditos = false;
    this.categoriaAtual = `Filtro: "${tag}"`;

    this.ferramentasFiltradas = this.ferramentasCompletas.filter(item => {
      const eOValor = item.valor ? item.valor.toLowerCase() === tag.toLowerCase() : false;
      const estaNasTags = item.tags ? item.tags.some((t: string) => t.toLowerCase() === tag.toLowerCase()) : false;
      return eOValor || estaNasTags;
    });
  }

  // Exibe a aba de créditos
  exibirCreditos() {
    this.mostrarBoasVindas = false;
    this.mostrarCreditos = true;
    this.categoriaAtual = 'Sobre o Projeto';
    this.menu.close();
  }

  // Volta a tela para o estado inicial de Boas-Vindas
  irParaHome() {
    this.mostrarBoasVindas = true;
    this.mostrarCreditos = false;
    this.categoriaAtual = '';
    this.ferramentasFiltradas = [];
    this.menu.close();
  }
}