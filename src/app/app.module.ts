import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TodoComponent } from './components/todo/todo.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import{MatButtonModule} from'@angular/material/button'
import{MatSnackBarModule} from'@angular/material/snack-bar'
import{MatIconModule} from'@angular/material/icon';
import { BlogComponent } from './components/blog/blog.component';
import { StudentComponent } from './components/student/student.component';
import { ProductComponent } from './components/product/product.component'


@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    BlogComponent,
    StudentComponent,
    ProductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
