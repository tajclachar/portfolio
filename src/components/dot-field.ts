// Draws a name as a field of dots. Dots scatter away from the cursor and spring back,
// and as you scroll they rearrange into a rising bar chart.

const SPACING_DESKTOP = 5;
const DOT_SIZE = 2.6;
const SPACING_MOBILE = 4;
const MAX_DOTS = 4200;
const REPEL_RADIUS = 70;
const SPRING = 0.055;
const DAMPING = 0.82;
const BAR_HEIGHTS = [0.22, 0.34, 0.3, 0.48, 0.44, 0.62, 0.7, 0.92];

const SKY = [133, 183, 235];
const SIGNAL = [93, 202, 165];

type Point = [number, number];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function sampleMask(width: number, height: number, spacing: number, draw: (ctx: CanvasRenderingContext2D) => void): Point[] {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    draw(ctx);
    const data = ctx.getImageData(0, 0, width, height).data;
    const points: Point[] = [];
    for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
            if (data[(y * width + x) * 4 + 3] > 140) points.push([x, y]);
        }
    }
    return points;
}

// Pick n points spread evenly across a list, keeping its left-to-right order.
function resample(points: Point[], n: number): Point[] {
    if (points.length === 0) return Array.from({ length: n }, () => [0, 0]);
    return Array.from({ length: n }, (_, i) => points[Math.floor((i * points.length) / n)]);
}

function nameTargets(width: number, height: number, spacing: number, lines: string[]): Point[] {
    return sampleMask(width, height, spacing, (ctx) => {
        let size = Math.min(height / (lines.length * 1.05), 260);
        ctx.font = `700 ${size}px "Geist Variable", system-ui, sans-serif`;
        const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        if (widest > width * 0.9) size *= (width * 0.9) / widest;
        ctx.font = `700 ${size}px "Geist Variable", system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#000";
        const lineHeight = size * 0.98;
        const top = height / 2 - ((lines.length - 1) * lineHeight) / 2;
        lines.forEach((line, i) => ctx.fillText(line, width / 2, top + i * lineHeight));
    }).sort((a, b) => a[0] - b[0]);
}

function chartTargets(width: number, height: number, spacing: number): Point[] {
    return sampleMask(width, height, spacing, (ctx) => {
        const chartWidth = Math.min(width * 0.86, 760);
        const left = (width - chartWidth) / 2;
        const slot = chartWidth / BAR_HEIGHTS.length;
        const base = height * 0.86;
        const maxBar = height * 0.72;
        ctx.fillStyle = "#000";
        BAR_HEIGHTS.forEach((h, i) => {
            ctx.fillRect(left + i * slot + slot * 0.18, base - h * maxBar, slot * 0.64, h * maxBar);
        });
        ctx.fillRect(left, base + spacing * 2, chartWidth, spacing);
    }).sort((a, b) => a[0] - b[0]);
}

export function mountDotField(canvas: HTMLCanvasElement, section: HTMLElement) {
    const ctx = canvas.getContext("2d")!;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let count = 0;
    let pos = new Float32Array(0);
    let vel = new Float32Array(0);
    let from = new Float32Array(0);
    let to = new Float32Array(0);
    let tint = new Float32Array(0);
    let mouseX = -1e4;
    let mouseY = -1e4;
    let visible = true;
    let frame = 0;

    function build() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.round(rect.width);
        height = Math.round(rect.height);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const narrow = width < 640;
        let spacing = narrow ? SPACING_MOBILE : SPACING_DESKTOP;
        const lines = narrow ? ["TAJ", "CLACHAR"] : ["TAJ CLACHAR"];
        let name = nameTargets(width, height, spacing, lines);
        while (name.length > MAX_DOTS) {
            spacing += 1;
            name = nameTargets(width, height, spacing, lines);
        }
        const chart = resample(chartTargets(width, height, spacing), name.length);

        const previous = pos;
        count = name.length;
        pos = new Float32Array(count * 2);
        vel = new Float32Array(count * 2);
        from = new Float32Array(count * 2);
        to = new Float32Array(count * 2);
        tint = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            from[i * 2] = name[i][0];
            from[i * 2 + 1] = name[i][1];
            to[i * 2] = chart[i][0];
            to[i * 2 + 1] = chart[i][1];
            tint[i] = name[i][0] / width;
            if (previous.length >= (i + 1) * 2) {
                pos[i * 2] = previous[i * 2];
                pos[i * 2 + 1] = previous[i * 2 + 1];
            } else if (reduceMotion) {
                pos[i * 2] = from[i * 2];
                pos[i * 2 + 1] = from[i * 2 + 1];
            } else {
                pos[i * 2] = Math.random() * width;
                pos[i * 2 + 1] = Math.random() * height;
            }
        }
    }

    function morphProgress() {
        const rect = section.getBoundingClientRect();
        return smooth(clamp01(-rect.top / (rect.height * 0.6)));
    }

    function draw() {
        const t = morphProgress();
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < count; i++) {
            const xi = i * 2;
            const yi = xi + 1;
            const tx = from[xi] + (to[xi] - from[xi]) * t;
            const ty = from[yi] + (to[yi] - from[yi]) * t;

            if (reduceMotion) {
                pos[xi] = tx;
                pos[yi] = ty;
            } else {
                const dx = pos[xi] - mouseX;
                const dy = pos[yi] - mouseY;
                const d2 = dx * dx + dy * dy;
                if (d2 < REPEL_RADIUS * REPEL_RADIUS) {
                    const force = (1 - Math.sqrt(d2) / REPEL_RADIUS) * 6;
                    const inv = 1 / (Math.sqrt(d2) + 0.001);
                    vel[xi] += dx * inv * force;
                    vel[yi] += dy * inv * force;
                }
                vel[xi] = (vel[xi] + (tx - pos[xi]) * SPRING) * DAMPING;
                vel[yi] = (vel[yi] + (ty - pos[yi]) * SPRING) * DAMPING;
                pos[xi] += vel[xi];
                pos[yi] += vel[yi];
            }

            const speed = Math.min(1, Math.hypot(vel[xi], vel[yi]) / 5);
            const mix = Math.min(1, tint[i] * 0.7 + t * 0.6 + speed);
            const r = SKY[0] + (SIGNAL[0] - SKY[0]) * mix;
            const g = SKY[1] + (SIGNAL[1] - SKY[1]) * mix;
            const b = SKY[2] + (SIGNAL[2] - SKY[2]) * mix;
            ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.82 + speed * 0.18})`;
            ctx.fillRect(pos[xi] - DOT_SIZE / 2, pos[yi] - DOT_SIZE / 2, DOT_SIZE, DOT_SIZE);
        }
    }

    function loop() {
        frame = 0;
        if (!visible) return;
        draw();
        if (!reduceMotion) frame = requestAnimationFrame(loop);
    }

    function start() {
        if (!frame) frame = requestAnimationFrame(loop);
    }

    canvas.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });
    canvas.addEventListener("pointerleave", () => {
        mouseX = mouseY = -1e4;
    });

    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
    }).observe(section);

    let resizeTimer = 0;
    new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            build();
            start();
        }, 120);
    }).observe(canvas);

    if (reduceMotion) window.addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true });

    document.fonts.load('700 100px "Geist Variable"').finally(() => {
        build();
        start();
    });
}
