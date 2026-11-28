import { Component, OnInit,ViewChild,ElementRef } from '@angular/core';
import { Istudent } from 'src/app/model/studentinterface';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { UuidService } from 'src/app/services/uuid.service';
@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  @ViewChild("FirstnameRef")FirstnameRef!:ElementRef;
    @ViewChild("LastNameRef")LastNameRef!:ElementRef;
  @ViewChild("RollNoRef")RollNoRef!:ElementRef;
  @ViewChild("isActiveRef")isActiveRef!:ElementRef;
  trackby(index:number,item:any):number|string{
    return item.StdId
  }


  isIneditmode:boolean=false;
updateId:string|null=null;
studentArr: Istudent[] = [
  {
    Firstname: 'Rahul',
    LastName: 'Sharma',
    RollNo: 101,
    isActive: false,
    StdId: 'S101'
  },
  {
    Firstname: 'Priya',
    LastName: 'Patil',
    RollNo: 102,
    isActive: true,
    StdId: 'S102'
  },
 
];
  constructor(private uuid:UuidService,
    private snakbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }
  AddStudent(){
      let newobj:Istudent={
        Firstname:this.FirstnameRef.nativeElement.value,
        LastName:this.LastNameRef.nativeElement.value,
        RollNo:this.RollNoRef.nativeElement.value,
        isActive:this.isActiveRef.nativeElement.value==='true',
        StdId:this.uuid.getuuid()
      }
      this.studentArr.push(newobj)
      this.FirstnameRef.nativeElement.value='';
      this.LastNameRef.nativeElement.value='';
      this.RollNoRef.nativeElement.value='';
      this.isActiveRef.nativeElement.value='';
      this.snakbar.shoMessage("new Student added!!!")
    }
  
  // edit
  EditStudent(std:Istudent){
    let edobj=this.studentArr.find(t=>t.StdId===std.StdId)
    if(edobj){
     this.FirstnameRef.nativeElement.value=edobj.Firstname;
      this.LastNameRef.nativeElement.value=edobj.LastName;
        this.isActiveRef.nativeElement.value=edobj.isActive;
        this.RollNoRef.nativeElement.value=edobj.RollNo
        this.updateId=std.StdId;
        this.isIneditmode=true;




    }
  }

  updateStd(){
    let index=this.studentArr.findIndex(t=>t.StdId===this.updateId)
    let upobj={
       Firstname:this.FirstnameRef.nativeElement.value,
        LastName:this.LastNameRef.nativeElement.value,
        RollNo:this.RollNoRef.nativeElement.value,
        isActive:this.isActiveRef.nativeElement.value==='true',
        StdId:this.updateId!
      
    }
    this.studentArr[index]=upobj;
    this.FirstnameRef.nativeElement.value='';
      this.LastNameRef.nativeElement.value='';
      this.RollNoRef.nativeElement.value='';
      this.isActiveRef.nativeElement.value='';
      this.snakbar.shoMessage("Student Updated!!!")
    
  }

    deleteStudent(id:string){
      let confirmation=confirm("Are you sure to remove")
      if(confirmation){
        let index= this.studentArr.findIndex(t=>t.StdId===id)
        this.studentArr.splice(index,1)
              this.snakbar.shoMessage(" Student Removed!!!")

      }
    }

}
