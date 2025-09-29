import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { environment } from '../../env/environment';
import { Observable } from 'rxjs';
import { Comment } from '../interfaces/comment.interface';

type createCommentdto = {
  text: string,
  parentId?: string,
  userId: string
}

@Injectable({
  providedIn: 'root'
})

export class CommentService {
  // http: HttpClient = Inject(HttpClient);

  constructor(private http: HttpClient) {}

  getComments(parentId: string = ''): Observable<Comment[]> {
    let url = `${environment.apiBaseUrl}/comments`;
    if (parentId) {
      url += `?parentId=${parentId}`;
    }
    return this.http.get<Comment[]>(url);
  }

  createComment(comment: createCommentdto) {
    return this.http.post<any>(`${environment.apiBaseUrl}/comments`, comment)
  }
}
