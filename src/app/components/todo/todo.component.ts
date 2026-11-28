import { Component, OnInit,ViewChild,ElementRef } from '@angular/core';
import { Itodo } from 'src/app/model/todointerface';
import { UuidService } from 'src/app/services/uuid.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
  IsIneditMode:boolean=false;
  updateId:string|null=null;
  @ViewChild("TodoRef")TodoRef!:ElementRef;

  @ViewChild("IsCompletedRef")IsCompletedRef!:ElementRef;

  trackById(index:number,item:any):number|string{
    return item.todoId
  }

  todoArr:Array<Itodo>=[
    {
      TodoItem:"HTML",
    IsCompleted:true,
    TodoId:"B12"

    },
    {
      TodoItem:"Css",
    IsCompleted:false,
    TodoId:"B13"

    }
  ]

  constructor(private UUid:UuidService,
    private Snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

// add
  Addtodo(){
    let newobj:Itodo={
      TodoItem:this.TodoRef.nativeElement.value,
      IsCompleted:this.IsCompletedRef.nativeElement.value,
      TodoId:this.UUid.getuuid()

    }
    this.todoArr.push(newobj)
    this.TodoRef.nativeElement.value="";
    this.IsCompletedRef.nativeElement.value="";
    this.Snackbar.shoMessage("todo Added!!!")
  }


  // edit

  EditTodo(todo:Itodo){
    let edobj=this.todoArr.find(t=>t.TodoId===todo.TodoId)
    if(edobj){
      this.TodoRef.nativeElement.value=edobj.TodoItem,
          this.IsCompletedRef.nativeElement.value=edobj.IsCompleted,
          this.IsIneditMode=true,
          this.updateId=todo.TodoId

    }

  }


  // updtae


  updtaeTodo(){
    let index=this.todoArr.findIndex(t=>t.TodoId===this.updateId)
    let upobj:Itodo={
      TodoItem:this.TodoRef.nativeElement.value,
      IsCompleted:this.IsCompletedRef.nativeElement.value,
      TodoId:this.updateId!

    }
    this.todoArr[index]=upobj;
    this.IsIneditMode=false;
    this.updateId=null;
    this.TodoRef.nativeElement.value="";
    this.IsCompletedRef.nativeElement.value="";
    this.Snackbar.shoMessage("todo Updated!!!")
  
  }
  // delete

  DelTodo(todo:Itodo){
    let confirmation= confirm("Are you sure to delte todo??")
    if(confirmation){
      let index=this.todoArr.findIndex(t=>t.TodoId===todo.TodoId)
      this.todoArr.splice(index,1)
          this.Snackbar.shoMessage("todo Removed!!")

    }
  }

  //onchange
  onchnage(todo:Itodo){
    

    let updateobj={
      
IsCompleted:!todo.IsCompleted
    }
        let index=this.todoArr.findIndex(t=>t.TodoId===todo.TodoId)
this.todoArr[index].IsCompleted=updateobj.IsCompleted;
          this.Snackbar.shoMessage("Checkbox Updated Sucsesfully!!")

  }
}
