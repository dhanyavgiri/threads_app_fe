import { Component, Inject, OnInit, signal } from '@angular/core';
import { Comment} from './../comment/comment'
import { CommentService } from '../service/comment';
import { CommonModule } from '@angular/common';
import { CommentForm } from '../comment-form/comment-form';
import { UserService } from '../service/user';

@Component({
  selector: 'app-home',
  imports: [Comment, CommonModule, CommentForm],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  // commentService = Inject(CommentService)

  constructor(private commentService: CommentService, private userService: UserService) {}

  comments = signal<Comment[]>([])
  ngOnInit(): void {
    this.getComments();
  }

  createComment(formValues: {text: string}) {
    const { text } = formValues;
    const user = this.userService.getUserFromStorage();
    if (!user) {
      return;
    }
    this.commentService.createComment({
      text, userId: user._id
    }).subscribe((cmt: any) => {
      this.comments.set([
        cmt,
        ...this.comments()
      ])
    })

  }

  getComments() {
    this.commentService.getComments().subscribe((comments: any) => {
      this.comments.set(comments);
    })

    // this.commentService.getData().subscribe((data: any) => {
    //   console.log('data--->', data)
    // })
  }

  commentTrackBy(_index: number, comment: any) {
    return comment._id;
  }
}
