import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './user-list.html'
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  loading: boolean = true;

  constructor(private http: HttpClient, private router: Router, private cdr:ChangeDetectorRef) {
    console.log("user constructor invoked");
  }

  ngOnInit() {
    console.log("user ngOnInit invoked start");
    this.getUsers();
    console.log("user ngOnInit invoked end");
  }

  getUsers() {
    console.log("register getUsers invoked start");
    this.http.get<any[]>('http://localhost:8083/api/getUser').subscribe({
      next: (data) => {
        this.users = data;
        this.cdr.detectChanges();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching users', err);
        this.loading = false;
      }
    });
    console.log("register getUsers invoked end");
  }

  onView(id: number) {
    this.router.navigate(['/user/view', id]);
    this.cdr.detectChanges();
  }

  onEdit(user: any) {
    console.log("Editing user:", user);
    this.router.navigate(['/register', user.id]);
    this.cdr.detectChanges();
  }

  onDelete(id: number) {
    if (confirm("Are you sure you want to delete this user?")) {
      this.http.delete(`http://localhost:8083/api/deleteUser/${id}`).subscribe({
        next: () => {
          alert("User deleted successfully!");
          this.getUsers();
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error deleting user', err);
          alert("Failed to delete user.");
        }
      });
    }
  }
}
