// MyGame - Example implementation of Game interface

import { Game, GameFramework } from "./index.js";

const WIDTH = 800;
const HEIGHT = 600;

// Basisklasse: alles was sich bewegt und abprallt
abstract class Shape {
    public x: number;
    public y: number;
    public vx: number;
    public vy: number;
    public size: number;
    protected color: string;

    public constructor(x: number, y: number, vx: number, vy: number, size: number, color: string) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.size = size;
        this.color = color;
    }

    // Bewegung ist für alle Formen gleich -> nur einmal hier
    public update(deltaTime: number): void {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        if (this.x <= 0 || this.x + this.size >= WIDTH) this.vx = -this.vx;
        if (this.y <= 0 || this.y + this.size >= HEIGHT) this.vy = -this.vy;
    }

    // Zeichnen ist bei jeder Form anders -> jede Unterklasse macht ihr eigenes
    public abstract render(ctx: CanvasRenderingContext2D): void;
}

class Circle extends Shape {
    public render(ctx: CanvasRenderingContext2D): void {
        const r = this.size / 2;
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x + r, this.y + r, r, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Rectangle extends Shape {
    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

class MyGame extends Game {
    private objects: Shape[] = [];

    init(): void {
        this.objects.push(new Circle(0, 0, 100, 100, 50, "red"));
        this.objects.push(new Circle(400, 300, -150, 120, 50, "blue"));
        this.objects.push(new Rectangle(200, 100, 120, -90, 50, "green"));
        this.objects.push(new Rectangle(600, 400, -80, -130, 50, "orange"));
    }

    update(deltaTime: number): void {
        // statt a.update(), b.update(), ... einfach eine Schleife
        for (const obj of this.objects) {
            obj.update(deltaTime);
        }

        // jedes Paar nur einmal auf Kollision prüfen
        for (let i = 0; i < this.objects.length; i++) {
            for (let j = i + 1; j < this.objects.length; j++) {
                const a = this.objects[i];
                const b = this.objects[j];
                if (Math.abs(a.x - b.x) < a.size && Math.abs(a.y - b.y) < a.size) {
                    [a.vx, b.vx] = [b.vx, a.vx];
                    [a.vy, b.vy] = [b.vy, a.vy];
                }
            }
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        for (const obj of this.objects) {
            obj.render(ctx);
        }
    }
}

const game = new MyGame();
const framework = new GameFramework(game, WIDTH, HEIGHT, "canvas");
framework.start();
