import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-delete-person',
  template: `
    <h3>Are you sure you want to delete?</h3>
    <button (click)="delete()">Yes, Delete</button>
  `
})
export class DeletePersonComponent implements OnInit {

  id: number;

  constructor(
    private route: ActivatedRoute,
    private service: PersonService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = +this.route.snapshot.paramMap.get('id');
  }

  delete() {
    this.service.deletePerson(this.id)
      .subscribe(() => this.router.navigate(['/']));
  }
}
