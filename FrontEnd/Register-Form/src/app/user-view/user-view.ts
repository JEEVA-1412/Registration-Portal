import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-view',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './user-view.html'
})
export class UserView implements OnInit {
  user: any = {};
  loading: boolean = true;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.http.get(`http://localhost:8083/api/getUser/${id}`)
      .subscribe({
        next: (res) => {
          this.user = res;
          this.cdr.detectChanges();
          this.loading = false;
        },
        error: () => {
          alert('User not found!');
          this.router.navigate(['/users']);
          this.cdr.detectChanges();
        }
      });
  }

  goBack() {
    this.router.navigate(['/users']);
    this.cdr.detectChanges();
  }

}
