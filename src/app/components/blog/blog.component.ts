import { Component, OnInit,ViewChild,ElementRef } from '@angular/core';
import { Iblog } from 'src/app/model/blogintefcae';
import { UuidService } from 'src/app/services/uuid.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { blob } from 'stream/consumers';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  IsIneditMode:boolean=false;
updateId:string|null=null;
@ViewChild("TitleREf")TitleREf!:ElementRef;
@ViewChild("AuthorRef")AuthorRef!:ElementRef;
@ViewChild("DescriptionREf")DescriptionREf!:ElementRef;

 trackby(index:number,item:any):number|string{
    return item.blogId
  }

  BlogsArr: Iblog[] = [
  {
    blogId: '101',
    title: 'Introduction to Angular',
    description: 'Angular is a TypeScript-based frontend framework.',
    author: 'Rahul'
  },
  {
    blogId: '102',
    title: 'Learn JavaScript',
    description: 'JavaScript is used to create interactive web pages.',
    author: 'Priya'
  },
  {
    blogId: '103',
    title: 'Introduction to NodeJS',
    description: 'NodeJS is a JavaScript runtime environment.',
    author: 'Amit'
  },
  {
    blogId: '104',
    title: 'Learn MongoDB',
    description: 'MongoDB is a NoSQL database environment.',
    author: 'Sneha'
  }
];

  constructor(private uuid:UuidService,
    private snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

  AddBlogs(){
    let newobj:Iblog={
      title:this.TitleREf.nativeElement.value,
      author:this.AuthorRef.nativeElement.value,
      description:this.DescriptionREf.nativeElement.value,
      blogId:this.uuid.getuuid()
    }
    this.BlogsArr.push(newobj)
    this.TitleREf.nativeElement.value='';
    this.AuthorRef.nativeElement.value='';
    this.DescriptionREf.nativeElement.value='';
    this.snackbar.shoMessage("new Blog added!!!")
  }



  // edit
  EditBlogs(blog:Iblog){
let edobj=this.BlogsArr.find(t=>t.blogId==blog.blogId)
if(edobj){
      this.TitleREf.nativeElement.value=edobj.title,
        this.DescriptionREf.nativeElement.value=edobj.description,
      this.AuthorRef.nativeElement.value=edobj.author,
      this.updateId=blog.blogId;
      this.IsIneditMode=true;



}
  }


  // ..update
  UpdateBlogs(){
    let index=this.BlogsArr.findIndex(t=>t.blogId===this.updateId)
    let upobj:Iblog={
      title:this.TitleREf.nativeElement.value,
      author:this.AuthorRef.nativeElement.value,
      description:this.DescriptionREf.nativeElement.value,
      blogId:this.updateId!
    
    }
    this.BlogsArr[index]=upobj
    this.TitleREf.nativeElement.value='';
    this.AuthorRef.nativeElement.value='';
    this.DescriptionREf.nativeElement.value='';
          this.IsIneditMode=false;

    this.snackbar.shoMessage(" Blog Updated Sucsesfully!!!")
  
  }

  //delete
  RemoveBlogs(id:string){
    let confirmation=confirm("are you sure to remove this")
    if(confirmation){
      let index=this.BlogsArr.findIndex(t=>t.blogId===id);
      this.BlogsArr.splice(index,1)
          this.snackbar.shoMessage(" Blog Removed Sucsesfully!!!")

    }
  }

}
