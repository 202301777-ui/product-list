import { Component ,Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product: any;
  @Output() likeEvent = new EventEmitter<number>();

  likeProduct() {
    this.likeEvent.emit(this.product.id);
  } 
}