import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environments';
import { LoginUsuarioRequest } from '../interfaces/auth-request.interface';
import { Observable } from 'rxjs';
import { ApiResponse } from '../interfaces/api-response.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private http = inject(HttpClient);
  private apiURL: string = environment.BASE_URL



  login(objeto: LoginUsuarioRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiURL}auth/login`, objeto);
  }
}
