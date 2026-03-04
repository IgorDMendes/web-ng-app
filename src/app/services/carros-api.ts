import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CarroModel, CarroModelPost } from '../Models/carro-model';

@Injectable({
  providedIn: 'root',
})
export class CarrosApi {
  
  private readonly http: HttpClient = inject(HttpClient);

  GetAll(): Observable<CarroModel[]> {
    return this.http.get<CarroModel[]>("https://localhost:44304/api/carros");
  }

  GetById(id: number): Observable<CarroModel> {
    return this.http.get<CarroModel>(`https://localhost:44304/api/carros/${id}`);
  }

  GetByName(name: string): Observable<CarroModel[]> {
    return this.http.get<CarroModel[]>(`https://localhost:44304/api/carros/${name}`);
  }

  Post(carro: CarroModelPost):Observable<CarroModelPost> {
    return this.http.post<CarroModelPost>("https://localhost:44304/api/carros", carro);
  }

  Put(carro: CarroModel):Observable<CarroModel> {
    return this.http.put<CarroModel>(`https://localhost:44304/api/carros/${carro.Id}`, carro);
  }

  Delete(id: number):Observable<void> {
    return this.http.delete<void>(`https://localhost:44304/api/carros/${id}`);
  }
}
