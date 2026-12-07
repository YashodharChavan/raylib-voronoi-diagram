const r = require("raylib");
const g = require("./geometry");

const getRandom = (limit) => {
    return Math.floor(Math.random() * limit);
};

const generateRandomPoints = (screen, count) => {
    const points = [];

    for (let i = 0; i < count; i++) {
        points.push({
            x: getRandom(screen.width),
            y: getRandom(screen.height),
            color: {
                r: getRandom(255),
                g: getRandom(255),
                b: getRandom(255),
                a: 255,
            },
        });
    }

    return points;
};

const setup = () => {
    const world = {
        screen: {
            width: 600,
            height: 500,
        },
        count: 10,
        selectionStatus: false,
    };

    world.points = generateRandomPoints(world.screen, world.count);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "TITLE");
    r.SetTargetFPS(60);

    return world;
};

const isRunning = () => {
    return !r.WindowShouldClose();
};

const plotPoints = (points) => {
    points.forEach((point) => {
        r.DrawCircleV(point, 5, r.RED);
    });
};

const searchClosestPoint = (referencePoint, points) => {
    let distance = Infinity;
    let closest = null;

    for (const point of points) {
        const actualDistance = g.cartesianDistance(referencePoint, point);

        if (actualDistance < distance) {
            closest = point;
            distance = actualDistance;
        }
    }

    return closest;
};

const drawVoronoiDiagram = (screen, points) => {
    for (let y = 0; y < screen.height; y++) {
        for (let x = 0; x < screen.width; x++) {
            const closestPoint = searchClosestPoint({ x, y }, points);
            r.DrawPixel(x, y, closestPoint.color);
        }
    }
};

const draw = (world) => {
    r.BeginDrawing();

    drawVoronoiDiagram(world.screen, world.points);
    plotPoints(world.points);

    r.EndDrawing();
};

const update = (world) => {
    const { selectedPoint, points } = world;
    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        world.selectedPoint = searchClosestPoint(
            r.GetMousePosition(),
            points,
        );
    }

    if (r.IsMouseButtonReleased(r.MOUSE_BUTTON_LEFT)) {
        world.selectedPoint = null;
    }

    if (selectedPoint) {
        selectedPoint.x = r.GetMouseX();
        selectedPoint.y = r.GetMouseY();
    }
};

const tearDown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
