import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  signal,
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { HttpClient } from '@angular/common/http'
import { interval, Subscription } from 'rxjs'

@Component({
  selector: 'app-review-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review-test.component.html',
  styleUrl: './review-test.component.scss',
})
export class ReviewTestComponent implements OnInit {
  @ViewChild('unsafeBox')
  unsafeBox!: ElementRef<HTMLDivElement>

  protected title = 'Angular Review Test'
  protected userId = 10
  protected username = 'Abhilash'

  protected count = signal(0)
  protected profile = signal({
    name: 'John',
    age: 30,
  })

  // Intentional secrets
  private apiKey = 'sk_live_123456789'
  private databasePassword = 'admin123'

  // Intentional unused values
  private unusedCounter = 100
  protected unusedTitle = 'not used anywhere'

  private subscription?: Subscription

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Subscription without cleanup
    interval(1000).subscribe(() => {
      console.log('tick')
    })

    // Stored subscription but never unsubscribed
    this.subscription = interval(5000).subscribe(() => {
      console.log('another timer')
    })

    // Global listener without cleanup
    window.addEventListener('resize', () => {
      console.log(window.innerWidth)
    })

    // Loose equality
    if (this.userId == '10') {
      console.log('user matched')
    }

    // Empty catch
    try {
      JSON.parse('{invalid-json}')
    } catch (error) {}

    // JSON parse without meaningful handling
    const parsed = JSON.parse(localStorage.getItem('profile') || '{}')
    console.log(parsed)

    // Timer handle not retained
    setInterval(() => {
      console.log('running')
    }, 2000)

    // Unreachable code
    if (this.userId > 0) {
      return
      console.log('never runs')
    }
  }

  loadUser(): void {
    // Nested subscribe
    this.http.get(`/api/users/${this.userId}`).subscribe((user) => {
      this.http.get('/api/permissions').subscribe((permissions) => {
        console.log(user, permissions)
      })
    })
  }

  loadUserWithoutErrorHandler(): void {
    this.http.get('/api/users').subscribe((result) => {
      console.log(result)
    })
  }

  unsafeDomManipulation(): void {
    // Direct DOM access
    const element = document.getElementById('unsafe-target')

    if (element) {
      element.innerHTML = '<img src=x onerror=alert(1)>'
    }

    // ElementRef direct manipulation
    this.unsafeBox.nativeElement.innerHTML =
      '<script>alert("unsafe")</script>'
  }

  mutateSignalState(): void {
    // Mutating current object before setting it back
    const current = this.profile()

    current.name = 'Changed'

    this.profile.set(current)
  }

  calculateTotal(price: number, tax: number): number {
    const subtotal = price + tax

    // duplicate calculation
    const total = price + tax

    console.log(total)

    return subtotal
  }

  greetUser(
    name: string,
    title: string,
    department: string
  ): string {
    return `Hello ${name}`
  }

  dangerousEval(value: string): unknown {
    // dynamic code execution
    return eval(value)
  }

  triggerDebugger(): void {
    debugger
  }

  openExternalLink(): void {
    // target blank without noopener
    window.open('https://example.com', '_blank')
  }

  createTimer(): void {
    setInterval(() => {
      console.log('background timer')
    }, 1000)
  }

  attachListener(): void {
    document.addEventListener('click', () => {
      console.log('clicked')
    })
  }

  save(): void {
    // fire-and-forget HTTP call
    this.http.post('/api/save', {
      username: this.username,
    }).subscribe()
  }

  updateCount(): void {
    this.count.set(this.count() + 1)
  }
}