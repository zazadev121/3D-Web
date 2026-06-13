import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MessagePayload {
  Name: string;
  Email: string;
  Text: string;
}

export interface MessageResponse {
  id: string;
  Name: string;
  Email: string;
  Text: string;
}

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private readonly apiUrl =
    'https://6816213c32debfe95dbd88b6.mockapi.io/message';

  constructor(private http: HttpClient) {}

  sendMessage(
    name: string,
    email: string,
    message: string
  ): Observable<MessageResponse> {
    const payload: MessagePayload = {
      Name: name,
      Email: email,
      Text: message,
    };
    return this.http.post<MessageResponse>(this.apiUrl, payload);
  }
}
