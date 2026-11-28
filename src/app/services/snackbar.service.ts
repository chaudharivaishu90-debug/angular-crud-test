import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor( private snackBar:MatSnackBar) { }
  shoMessage(msg:string){
    this.snackBar.open(msg,'Close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:2500
      
    })
  }
}
