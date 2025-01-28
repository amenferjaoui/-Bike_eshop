import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bike } from '../models/bike';
import { Accessory } from '../models/accessory';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private http: HttpClient) { }

  getBikes(): Observable<Bike[]> {
    return this.http.get<Bike[]>('/bikes.json');
  }

  getAccessories(): Observable<Accessory[]> {
    return this.http.get<Accessory[]>('/accessories.json');
  }
}
