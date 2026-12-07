const square = (x) => {
    return x * x;
};

const cartesianDistance = (pointA, pointB) => {
    return (square(pointA.x - pointB.x) + square(pointA.y - pointB.y)) ** 0.5;
};

const getCenterOffset = (parentDimension, childDimension) => {
    return (parentDimension - childDimension) / 2;
};

const toRadians = (degrees) => {
    return (degrees * Math.PI) / 180;
};

const toDegrees = (radians) => {
    return (radians * 180) / Math.PI;
};

const getXOnCircle = (originX, radius, theta) => {
    return originX + radius * Math.cos(toRadians(theta));
};

const getYOnCircle = (originY, radius, theta) => {
    return originY + radius * Math.sin(toRadians(theta));
};

module.exports = {
    cartesianDistance,
    getCenterOffset,
    getXOnCircle,
    getYOnCircle,
    toRadians,
    toDegrees,
};
