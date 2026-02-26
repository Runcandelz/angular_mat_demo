import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule, MatFormFieldModule, MatButtonModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule, MatSliderModule,
    MatSnackBarModule, MatCardModule, MatIconModule, MatTooltipModule,
    MatProgressBarModule, MatChipsModule, MatDividerModule,
  ],
  templateUrl: './register.html',
})
export class RegisterComponent implements OnInit {
  registrationForm!: FormGroup;
  hidePassword = true;
  formProgress = 0;
  genderOptions = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
  skillOptions = ['Angular', 'React', 'Vue', 'TypeScript', 'Node.js', 'Python'];
  selectedSkills: string[] = [];

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      gender: ['', Validators.required],
      birthDate: [null, [Validators.required, this.ageValidator]],
      address: [''],
      angularSkillLevel: [1],
    });

    this.registrationForm.valueChanges.subscribe(() => {
      const controls = Object.values(this.registrationForm.controls);
      const filled = controls.filter(c => c.valid).length;
      this.formProgress = Math.round((filled / controls.length) * 100);
    });
  }

  ageValidator(control: AbstractControl) {
    if (!control.value) return null;
    const age = new Date().getFullYear() - new Date(control.value).getFullYear();
    return age < 18 ? { underage: true } : null;
  }

  addSkill(skill: string) {
    if (!this.selectedSkills.includes(skill)) this.selectedSkills.push(skill);
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      console.log('Submitted:', { ...this.registrationForm.value, skills: this.selectedSkills });
      this.snackBar.open('🎉 Registration Successful!', 'Close', { duration: 3000 });
      this.registrationForm.reset();
      this.selectedSkills = [];
    } else {
      this.snackBar.open('⚠️ Please fix all errors.', 'Close', { duration: 3000 });
    }
  }
}