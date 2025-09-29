import { CommonModule } from '@angular/common';
import { Component, effect, Input, signal } from '@angular/core';
import { CommentForm } from '../comment-form/comment-form';
import { CommentService } from '../service/comment';
import { UserService } from '../service/user';

@Component({
  selector: 'app-comment',
  imports: [CommonModule, CommentForm],
  templateUrl: './comment.html',
  styleUrl: './comment.scss'
})
export class Comment {
  
  @Input() comment!: any
  isExpanded = signal(false);
  isReplying = signal(false);
  nestedComments= signal<any>([]);

  constructor(private commentService: CommentService, private userService: UserService) {}

  nestedCommentsEffect = effect(() => {
    if(this.isExpanded()) {
      this.commentService.getComments(this.comment._id).subscribe((cmts: any) => {
        this.nestedComments.set(cmts);
      })
    }
  })

  toggleExpanded () {
    this.isExpanded.set(!this.isExpanded());
  }

  toggleReplying() {
    this.isReplying.set(!this.isReplying());
    if (this.isReplying()) {
      this.isExpanded.set(true);
    }
  }

  createComment(formValues: { text: string}) {
    const { text } = formValues;
    const user = this.userService.getUserFromStorage();
    if (!user) {
      return;
    }
    this.commentService.createComment({
      text, userId: user._id, parentId: this.comment._id
    }).subscribe((cmt: any) => {
      this.nestedComments.set([
        cmt,
        ...this.nestedComments()
      ])
    })
  }

  commentTrackBy(_index: number, comment: any) {
    return comment._id;
  }
}
