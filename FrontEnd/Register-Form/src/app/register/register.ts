import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './register.html'
})
export class RegisterComponent implements OnInit {
  data: any = {};
  countries: any[] = [];
  states: any[] = [];
  cities: any[] = [];

  ageError: boolean = false;
  editMode: boolean = false;
  userId: number | null = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cdr : ChangeDetectorRef
  ) {
    console.log("register constructor invoked");
  }

  ngOnInit(): void {
    console.log("register ngOnInit invoked start");

    this.userId = this.route.snapshot.paramMap.get('id')
      ? Number(this.route.snapshot.paramMap.get('id'))
      : null;

    if (this.userId) {
      this.editMode = true;
      this.loadUserData(this.userId);
    }

    this.http.get<any[]>('http://localhost:8083/api/countries')
      .subscribe({
        next: (res) => {
          console.log('Countries API Response:', res);
          this.countries = res;
          this.cdr.detectChanges();
        }
      });

    console.log("register ngOnInit invoked end");
  }

  loadUserData(id: number) {
    this.http.get<any>(`http://localhost:8083/api/getUser/${id}`).subscribe({
      next: (user) => {
        console.log("Editing user data:", user);
        this.data = user;
        this.cdr.detectChanges();
      },
      error: () => alert("Failed to load user data")
    });
  }

  calculateAge() {
    if (!this.data.dateOfBirth) {
      this.data.age = '';
      return;
    }

    const dob = new Date(this.data.dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    this.data.age = age;
    this.validateAge();
  }

  validateAge() {
    if (!this.data.age || !this.data.dateOfJoin) {
      this.ageError = false;
      return;
    }
    this.ageError = this.data.age < 18;
  }

  onSubmit() {
    this.validateAge();
    if (this.ageError) {
      alert('Age must be 18 or above to join.');
      return;
    }

    if (this.editMode && this.userId) {
      this.http.put(`http://localhost:8083/api/updateUser/${this.userId}`, this.data).subscribe({
        next: () => {
          alert('User updated successfully!');
          this.router.navigate(['/users']);
          this.cdr.detectChanges();
        },
        error: () => {
          alert('Failed to update user.');
        }
      });
    } else {
      this.http.post('http://localhost:8083/api/saveUser', this.data).subscribe({
        next: () => {
          alert('Form submitted successfully!');
          this.data = {};
          this.router.navigate(['/users']);
          this.cdr.detectChanges();
        },
        error: () => {
          alert('Something went wrong!');
        }
      });
    }
  }

  onCountryChange(event: any) {
    console.log("register onCountryChange invoked start");
    const selectedOption = event.target.selectedOptions[0];
    const countryName = selectedOption.value;
    const countryCode = selectedOption.getAttribute('data-country_code');

    this.data.country = countryName;

    if (countryCode) {
      this.http.get<any[]>(`http://localhost:8083/api/states/${countryCode}`)
        .subscribe(data => {
          console.log("states:", data);
          this.states = data;
          this.cdr.detectChanges();
          this.data.state = '';
        });
    } else {
      this.states = [];
      this.data.state = '';
    }
    console.log("register onCountryChange invoked end");
  }

  onStateChange(event: any) {
    console.log("register onStateChange invoked start");

    const selectedOption = event.target.selectedOptions[0];
    const stateName = selectedOption.value;
    const stateCode = selectedOption.getAttribute('data-state_code');
    const countryCode = this.countries.find(c => c.country_name === this.data.country)?.country_code;

    this.data.state = stateName;

    if (countryCode && stateCode) {
      this.http.get<any[]>(`http://localhost:8083/api/cities/${countryCode}/${stateCode}`)
        .subscribe(data => {
          console.log("cities:", data);
          this.cities = data;
          this.cdr.detectChanges();
          this.data.city = '';
        });
    } else {
      this.cities = [];
      this.data.city = '';
    }
    console.log("register onStateChange invoked end");
  }
}
