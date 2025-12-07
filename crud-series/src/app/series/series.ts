import { Component, OnInit } from '@angular/core';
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
  serie: Serie = { titulo: '', duracion: 0, genero: '' };
  editando = false;

  constructor(private seriesService: SeriesService) {}

  ngOnInit() {
    this.obtenerSeries();
  }

  obtenerSeries() {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
    });
  }

  guardar() {
    if (this.editando) {
      this.seriesService.actualizarSerie(this.serie._id!, this.serie)
        .subscribe(() => {
          this.obtenerSeries();
          this.resetearFormulario();
        });
    } else {
      this.seriesService.crearSerie(this.serie)
        .subscribe(() => {
          this.obtenerSeries();
          this.resetearFormulario();
        });
    }
  }

  editar(serie: Serie) {
    this.serie = { ...serie };
    this.editando = true;
  }

  eliminar(id?: string) {
    if (!id) return;
    this.seriesService.eliminarSerie(id).subscribe(() => this.obtenerSeries());
  }

  resetearFormulario() {
    this.serie = { titulo: '', duracion: 0, genero: '' };
    this.editando = false;
  }
}
