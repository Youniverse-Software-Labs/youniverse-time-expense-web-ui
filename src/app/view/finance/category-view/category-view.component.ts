import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { Router } from '@angular/router';
import { FinanceService } from '../../../core/http-services/finance.service';
import { PostingLine } from '../posting/posting.component';
import { Category } from '../../../core/models/financialmodel';
@Component({
  selector: 'tec-category-view',
  templateUrl: './category-view.component.html',
  styleUrls: ['./category-view.component.css'],
})
export class CategoryViewComponent implements OnInit, OnDestroy {
  @Input() categories: Category[] = [];

  @Input() mapping: Map<number, number[]> = new Map<number, number[]>();
  private keywordInputSubject: Subject<{
    category: Category;
    keyword: string;
  }> = new Subject();

  constructor(private financeService: FinanceService, private router: Router) {}

  ngOnInit(): void {
    // Subscribe to the input subject with debouncing
    this.keywordInputSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged((prev, curr) => prev.keyword === curr.keyword) // Check if the keyword has changed
      )
      .subscribe(({ category, keyword }) => {
        this.onKeywordsChange(category, keyword);
      });
  }

  ngOnDestroy(): void {
    // Clean up subscription on component destruction
    this.keywordInputSubject.unsubscribe();
  }

  toggleChildrenVisibility(category: Category): void {
    category.isOpen = !category.isOpen; // Toggle visibility
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault(); // Allow drop
  }

  onDrop(event: DragEvent, targetCategory: Category): void {
    event.preventDefault();
    const itemData = event.dataTransfer?.getData('application/json');
    if (itemData) {
      const item = JSON.parse(itemData);
      this.assignCategory(item, targetCategory);
    }
  }

  private assignCategory(item: PostingLine, category: Category): void {
    if (this.mapping.has(category.id)) {
      // If the key exists, append the new value to the existing array
      this.mapping.get(category.id)!.push(item.id);
    } else {
      // If the key does not exist, create a new array with the value
      this.mapping.set(category.id, [item.id]);
    }
    console.dir('assigned item, mappings now at: ' + this.mapping.size);
  }

  // Method to handle input events
  onKeywordInput(event: Event, category: Category): void {
    const inputElement = event.target as HTMLInputElement;
    const keyword = inputElement.value;

    // Emit the input change with category information
    this.keywordInputSubject.next({ category, keyword });
  }

  onKeywordsChange(category: Category, keyword: string): void {
    console.log(`Updated keywords for category ${category.name}: ${keyword}`);
    category.keywords = keyword; // Update the category's keywords

    // You can implement additional logic here, such as saving changes to a server
  }

  onAddCategory(category: Category) {
    // empty
  }

  do_deleteCategory(categories: Category[], categoryId: number): Category[] {
    this.mapping.delete(categoryId);

    return categories
      .filter(category => category.id !== categoryId) // Remove the category itself
      .map(category => ({
        ...category,
        children: category.children
          ? this.do_deleteCategory(category.children, categoryId)
          : [],
      })) // Recursively remove from children
      .filter(
        category =>
          (category.children && category.children.length > 0) ||
          category.id !== categoryId
      ); // Remove empty categories
  }

  onDeleteCategory(category: Category) {
    this.financeService.deleteCategory(category).subscribe(data => {
      this.categories = this.do_deleteCategory(this.categories, data.id);
      console.log('delete category successful ' + data);
    });
  }
}
