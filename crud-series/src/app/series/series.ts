import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Serie } from '../models/serie.model';
import { SeriesService } from '../services/series-service';

@Component({
  selector: 'app-series',
  standalone: false,
  templateUrl: './series.html',
  styleUrl: './series.css',
})
export class Series implements OnInit {

  series: Serie[] = [];
  serie: Serie = { titulo: '', duracion: 0, genero: '' ,clasificacion: '',
  anioEstreno: 0,calificacion: ''};
  editando = false;

  constructor(
    private seriesService: SeriesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.verCambios();
  }

  verCambios() {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data.filter(s => s.titulo && s.genero);
      this.cdr.detectChanges(); 
    });
  }

  guardar() {
    if (this.editando && this.serie._id) {
      this.seriesService.actualizarSerie(this.serie._id, this.serie)
        .subscribe(() => {
          this.resetearFormulario();
          this.cdr.detectChanges();
        });
    } else {
      this.seriesService.crearSerie(this.serie)
        .subscribe(() => {
          this.resetearFormulario();
          this.cdr.detectChanges();
        });
    }
  }

  editar(serie: Serie) {
    this.serie = { ...serie };
    this.editando = true;
    this.cdr.detectChanges();
  }

  eliminar(id?: string) {
    if (!id) return;
    this.seriesService.eliminarSerie(id).subscribe(() => {
      this.cdr.detectChanges();
    });
  }

  resetearFormulario() {
    this.serie = { titulo: '', duracion: 0, genero: '',
    clasificacion: '',
    anioEstreno: 0,
    calificacion: ''};
    this.editando = false;
  }

  trackById(index: number, serie: Serie) {
    return serie._id;
  }
}

