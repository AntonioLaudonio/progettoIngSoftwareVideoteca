import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Film } from '../../core/film.model';
import { FilmApiService } from '../../core/film-api.service';
import { FILM_FIELDS, FieldDef } from '../../core/film-fields';

@Component({
  selector: 'app-film-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './film-form.component.html',
  styleUrl: './film-form.component.css'

})
export class FilmFormComponent implements OnChanges {
  @Input() film: Film | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  fields: FieldDef[] = FILM_FIELDS;
  form: FormGroup;

  constructor(private fb: FormBuilder, private api: FilmApiService) {
    this.form = this.buildForm();
  }

  ngOnChanges(): void {
    this.form = this.buildForm();

    if (this.film) {
      this.form.patchValue({
        titolo: this.film.titolo,
        regista: this.film.regista,
        annoUscita: this.film.annoUscita,
        genere: this.film.genere,
        valutazione: this.film.valutazione,
        statoVisione: this.film.statoVisione
      });
    }
  }

  private buildForm(): FormGroup {
    const group: any = {};

    for (let i = 0; i < this.fields.length; i++) {
      const f = this.fields[i];
      const validators = [];

      if (f.required) validators.push(Validators.required);
      if (f.type === 'number' && f.min != null) validators.push(Validators.min(f.min));
      if (f.type === 'number' && f.max != null) validators.push(Validators.max(f.max));

      group[f.name] = ['', validators];
    }

    return this.fb.group(group);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Film = this.form.value;

    if (this.film && this.film.id) {
      this.api.update(this.film.id, payload).subscribe({
        next: () => this.saved.emit(),
        error: (err) => { alert('Errore salvataggio'); console.error(err); }
      });
    } else {
      this.api.add(payload).subscribe({
        next: () => this.saved.emit(),
        error: (err) => { alert('Errore creazione'); console.error(err); }
      });
    }
  }
}
