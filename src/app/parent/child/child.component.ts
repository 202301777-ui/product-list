import { Component, Input , Output, EventEmitter } from '@angular/core';
 

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() message!: string;
  messageToParent = "Hello Parent, I am your Child!";
  @Output() messageEvent = new EventEmitter<string>(); 
  sendMessage() {
    this.messageEvent.emit(this.messageToParent);
  }
}
  
