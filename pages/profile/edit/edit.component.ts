
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit.component.html'
})
export class EditComponent {

  profileForm: FormGroup;

  constructor(private fb: FormBuilder){

    this.profileForm = this.fb.group({

      nombres:['', Validators.required],
      apellidos:['', Validators.required],
      telefono:[''],
      email:['', [Validators.required, Validators.email]],
      identidad:[''],
      nacimiento:['']

    });

  }

  guardar(){

    if(this.profileForm.valid){
      console.log(this.profileForm.value);
    }

  }

  get f(){
    return this.profileForm.controls;
  }

}
