import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { FilmApiService } from '../../core/film-api.service';
import { Film } from '../../core/film.model';
import { FilmFormComponent } from '../film-form/film-form.component';

@Component({
  selector: 'app-film-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilmFormComponent],
  templateUrl: './film-list.component.html',
  styleUrls: ['./film-list.component.css']

})
export class FilmListComponent implements OnInit {
  films: Film[] = [];

  q = '';
  sort = 'titolo';
  dir = 'asc';

  showForm = false;
  editing: Film | null = null;

  // --- Salvataggi ---
  saves: string[] = [];
  selectedSave = '';
  showLoadDialog = false;

  constructor(private api: FilmApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.list(this.q, this.sort, this.dir).subscribe({
      next: (data) => {
        this.films = data.slice();
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert('Errore caricamento');
        console.error(err);
      }
    });
  }

  onSearch(): void {
    this.load();
  }

  onNew(): void {
    this.editing = null;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  onEdit(f: Film): void {
    this.editing = {
      id: f.id,
      titolo: f.titolo,
      regista: f.regista,
      annoUscita: f.annoUscita,
      genere: f.genere,
      valutazione: f.valutazione,
      statoVisione: f.statoVisione
    };
    this.showForm = true;
    this.cdr.detectChanges();
  }

  onDelete(f: Film): void {
    if (!f.id) return;

    const ok = confirm(`Eliminare "${f.titolo}"?`);
    if (!ok) return;

    this.api.delete(f.id).subscribe({
      next: () => this.load(),
      error: (err) => {
        alert('Errore eliminazione');
        console.error(err);
      }
    });
  }

  onSaved(): void {
    this.showForm = false;
    this.editing = null;
    this.load();
    this.cdr.detectChanges();
  }

  onCancel(): void {
    this.showForm = false;
    this.editing = null;
    this.cdr.detectChanges();
  }


  // SALVA: chiede nome e salva su data/saves/{nome}.json
  onSave(): void {
    const name = (prompt('Nome del salvataggio?', '') || '').trim();
    if (!name) return;

    this.api.saveAs(name).subscribe({
      next: () => {
        alert('Salvato: ' + name);
      },
      error: (err) => {
        alert('Errore nel salvataggio');
        console.error(err);
      }
    });
  }

  // CARICA: apre la schermata (modal) e carica lista salvataggi
  onLoad(): void {
    this.showLoadDialog = true;
    this.selectedSave = '';
    this.refreshSaves();
    this.cdr.detectChanges();
  }

  closeLoadDialog(): void {
    this.showLoadDialog = false;
    this.selectedSave = '';
    this.cdr.detectChanges();
  }

  refreshSaves(): void {
    this.api.listSaves().subscribe({
      next: (list) => {
        this.saves = list ? list.slice() : [];

        // se quello selezionato non esiste più, resetta
        let found = false;
        for (let i = 0; i < this.saves.length; i++) {
          if (this.saves[i] === this.selectedSave) found = true;
        }
        if (!found) this.selectedSave = '';

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        // non blocco l'app se la lista salvataggi fallisce
      }
    });
  }

  loadSelectedSave(): void {
    const name = (this.selectedSave || '').trim();
    if (!name) return;

    const ok = confirm(`Caricare il salvataggio "${name}"? (sovrascrive la lista in memoria)`);
    if (!ok) return;

    this.api.loadFrom(name).subscribe({
      next: () => {
        this.load();            // ricarica film dal backend
        this.closeLoadDialog(); // chiudi modal
        alert('Caricato: ' + name);
      },
      error: (err) => {
        alert('Errore nel caricamento');
        console.error(err);
      }
    });
  }
}
