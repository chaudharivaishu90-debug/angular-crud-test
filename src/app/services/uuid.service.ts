import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UuidService {


  getuuid():string{
    return Math.random().toString(36).substring(2,10);
  }
  constructor() { }
}
