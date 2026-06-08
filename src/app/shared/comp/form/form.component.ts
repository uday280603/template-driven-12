import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {



  leaveTypes : string[] = [
  "Casual Leave",
  "Sick Leave",
  "Annual Leave",
  "Earned Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Bereavement Leave",
  "Compensatory Leave",
  "Unpaid Leave",
  "Half-Day Leave",
  "Work From Home",
  "Emergency Leave"
];

@ViewChild('leaveform')leaveform!:NgForm;

  constructor(private _snackbar : SanckbarService) { }

  minDate: string = '';

ngOnInit() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  this.minDate = tomorrow.toISOString().split('T')[0];
}

applyLeave(){
  if(this.leaveform.invalid){
    this.leaveform.form.markAllAsTouched();
    return

  }
  else{
    this._snackbar.openSnackbar(`APPLIED FOR LEAVE`);
    this.leaveform.reset()


  }

}

}
