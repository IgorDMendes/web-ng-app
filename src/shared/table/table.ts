import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CarroModel } from '../../app/Models/carro-model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  imports: [FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
    @Input() carro:CarroModel[] = [];
    @Output() excluirCarro = new EventEmitter<number>()

  ExcluirCarro() {
    this.excluirCarro.emit();
  }
  
  


    
}
