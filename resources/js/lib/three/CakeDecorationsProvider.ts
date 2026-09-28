import * as THREE from 'three';
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js';

export class CakeDecorationsProvider {
    materials: Record<string, THREE.Material>;

    constructor() {
        this.materials = this._initDecorationMaterials();
    }

    private _initDecorationMaterials() {
        return {
            roseMat: new THREE.MeshPhysicalMaterial({
                color: 0xffb7b2,
                roughness: 0.4,
                metalness: 0.0,
                clearcoat: 0.3,
                clearcoatRoughness: 0.4,
                sheen: 0.5,
                sheenRoughness: 0.6,
                sheenColor: new THREE.Color(0xffd0cc),
                side: THREE.DoubleSide,
            }),
            leafMat: new THREE.MeshPhysicalMaterial({
                color: 0x8fbf7a,
                roughness: 0.5,
                metalness: 0.0,
                clearcoat: 0.2,
                clearcoatRoughness: 0.5,
                sheen: 0.3,
                sheenRoughness: 0.7,
                sheenColor: new THREE.Color(0xc5e8b0),
                side: THREE.DoubleSide,
            }),
            pearlMat: new THREE.MeshPhysicalMaterial({
                color: 0xfff8f0,
                roughness: 0.05,
                metalness: 0.15,
                clearcoat: 1.0,
                clearcoatRoughness: 0.02,
                iridescence: 0.6,
                iridescenceIOR: 1.3,
                sheen: 0.8,
                sheenRoughness: 0.2,
                sheenColor: new THREE.Color(0xffe8dd),
                reflectivity: 0.9,
            }),
            starMat: new THREE.MeshPhysicalMaterial({
                color: 0xffd700,
                roughness: 0.15,
                metalness: 0.6,
                clearcoat: 0.8,
                clearcoatRoughness: 0.1,
                emissive: 0x332200,
                emissiveIntensity: 0.15,
            }),
            heartMat: new THREE.MeshPhysicalMaterial({
                color: 0xff6b7a,
                roughness: 0.3,
                metalness: 0.0,
                clearcoat: 0.5,
                clearcoatRoughness: 0.2,
                sheen: 0.4,
                sheenRoughness: 0.4,
                sheenColor: new THREE.Color(0xffa0aa),
            }),
            bowMat: new THREE.MeshPhysicalMaterial({
                color: 0xe2f0cb,
                roughness: 0.45,
                metalness: 0.0,
                clearcoat: 0.2,
                clearcoatRoughness: 0.5,
                sheen: 0.6,
                sheenRoughness: 0.5,
                sheenColor: new THREE.Color(0xf0fae0),
                side: THREE.DoubleSide,
            }),
            chocoMat: new THREE.MeshPhysicalMaterial({
                color: 0x3d1f0b,
                roughness: 0.08,
                metalness: 0.05,
                clearcoat: 0.9,
                clearcoatRoughness: 0.05,
                reflectivity: 0.7,
                sheen: 0.3,
                sheenRoughness: 0.3,
                sheenColor: new THREE.Color(0x5a3015),
            }),
            goldMat: new THREE.MeshPhysicalMaterial({
                color: 0xe6b85c,
                metalness: 1,
                roughness: 0.19,
                clearcoat: 0.65,
                clearcoatRoughness: 0.12,
                envMapIntensity: 1.3,
            }),
        };
    }

    createRose(color?: THREE.ColorRepresentation): THREE.Group {
        const roseGroup = new THREE.Group();
        roseGroup.name = 'deco_rose';
        const baseColor = new THREE.Color(color ?? 0xffb7b2);

        // Cupped petals wrap around the bud and curl outward at their rims.
        [3, 5, 7, 9].forEach((count, layer) => {
            const material = (
                this.materials.roseMat as THREE.MeshPhysicalMaterial
            ).clone();
            material.color.copy(baseColor).multiplyScalar(0.78 + layer * 0.08);
            material.roughness = 0.62;
            material.clearcoat = 0.08;
            const radius = 0.018 + layer * 0.029;
            const height = 0.095 - layer * 0.013;
            const arc = ((Math.PI * 2) / count) * 1.45;
            const geometry = new ParametricGeometry(
                (u, v, target) => {
                    const angle = (u - 0.5) * arc;
                    const rim = Math.sin(u * Math.PI);
                    const r = 0.008 + radius * Math.sin(v * Math.PI * 0.58);
                    const curl = Math.pow(v, 6) * (0.008 + layer * 0.005);
                    target.set(
                        Math.sin(angle) * (r + curl),
                        0.005 +
                            height * v -
                            0.019 * v * (1 - rim) -
                            curl * 0.45,
                        Math.cos(angle) * (r + curl),
                    );
                },
                20,
                16,
            );

            for (let i = 0; i < count; i++) {
                const petal = new THREE.Mesh(geometry, material);
                petal.rotation.y = (i / count) * Math.PI * 2 + layer * 0.57;
                petal.scale.y = 1 + Math.sin(i * 2.4) * 0.06;
                petal.castShadow = true;
                petal.receiveShadow = true;
                roseGroup.add(petal);
            }
        });

        return roseGroup;
    }

    // Realistic leaf with folded vein
    createLeaf(): THREE.Group {
        const leafGroup = new THREE.Group();
        leafGroup.name = 'deco_leaf';

        const pointOnLeaf = (
            u: number,
            v: number,
            target = new THREE.Vector3(),
        ) => {
            const width = Math.pow(Math.sin(v * Math.PI), 0.85) * 0.046;
            const edge = 1 + 0.035 * Math.sin(v * Math.PI * 18);

            return target.set(
                u * width * edge,
                0.008 +
                    Math.sin(v * Math.PI) * 0.019 * (1 - Math.abs(u)) +
                    v * v * 0.015,
                (v - 0.5) * 0.21,
            );
        };
        const leaf = new THREE.Mesh(
            new ParametricGeometry(
                (u, v, target) => {
                    pointOnLeaf(u * 2 - 1, v, target);
                },
                16,
                32,
            ),
            this.materials.leafMat,
        );
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        leafGroup.add(leaf);
        const veinMaterial = new THREE.MeshStandardMaterial({
            color: 0x658849,
            roughness: 0.75,
        });
        const addVein = (points: THREE.Vector3[], radius: number) => {
            points.forEach((point) => {
                point.y += 0.001;
            });
            leafGroup.add(
                new THREE.Mesh(
                    new THREE.TubeGeometry(
                        new THREE.CatmullRomCurve3(points),
                        16,
                        radius,
                        5,
                        false,
                    ),
                    veinMaterial,
                ),
            );
        };
        addVein(
            Array.from({ length: 9 }, (_, i) => pointOnLeaf(0, i / 8)),
            0.0015,
        );

        for (let i = 1; i <= 5; i++) {
            const start = i * 0.12;
            [-1, 1].forEach((side) =>
                addVein(
                    [
                        pointOnLeaf(0, start),
                        pointOnLeaf(side * 0.45, start + 0.08),
                        pointOnLeaf(side * 0.88, start + 0.16),
                    ],
                    0.00065,
                ),
            );
        }

        return leafGroup;
    }

    createGoldBall(): THREE.Group {
        const group = new THREE.Group();
        group.name = 'deco_gold_ball';
        const ball = new THREE.Mesh(
            new THREE.SphereGeometry(0.095, 48, 32),
            this.materials.goldMat,
        );
        ball.position.y = 0.093;
        ball.castShadow = true;
        ball.receiveShadow = true;
        group.add(ball);

        return group;
    }

    createPearlString(
        length: number = 0.5,
        beadRadius: number = 0.018,
    ): THREE.Group {
        const stringGroup = new THREE.Group();
        stringGroup.name = 'deco_pearl_string';

        const beadGeo = new THREE.SphereGeometry(beadRadius, 16, 16);
        const count = Math.floor(length / (beadRadius * 2));

        for (let i = 0; i < count; i++) {
            const bead = new THREE.Mesh(beadGeo, this.materials.pearlMat);
            bead.position.x = i * (beadRadius * 1.85);
            bead.castShadow = true;
            stringGroup.add(bead);
        }

        return stringGroup;
    }

    createStarCluster(): THREE.Group {
        const cluster = new THREE.Group();
        cluster.name = 'deco_star_cluster';

        // 5-pointed star shape using custom points
        const starShape = new THREE.Shape();
        const outerR = 0.04,
            innerR = 0.018;

        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
            const r = i % 2 === 0 ? outerR : innerR;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;

            if (i === 0) {
starShape.moveTo(x, y);
} else {
starShape.lineTo(x, y);
}
        }

        starShape.closePath();
        const starGeo = new THREE.ExtrudeGeometry(starShape, {
            depth: 0.015,
            bevelEnabled: true,
            bevelThickness: 0.003,
            bevelSize: 0.003,
            bevelSegments: 2,
        });

        const positions = [
            [0, 0, 0],
            [0.06, 0.01, 0.04],
            [-0.05, -0.01, 0.07],
        ];
        positions.forEach((pos) => {
            const star = new THREE.Mesh(starGeo, this.materials.starMat);
            star.position.set(pos[0], pos[1], pos[2]);
            star.rotation.set(Math.random(), Math.random(), Math.random());
            star.castShadow = true;
            cluster.add(star);
        });

        return cluster;
    }

    createHeartTopper(color?: THREE.ColorRepresentation): THREE.Group {
        const topperGroup = new THREE.Group();
        topperGroup.name = 'deco_heart_topper';

        // Heart shape via path
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0.02);
        heartShape.bezierCurveTo(0, 0.04, -0.02, 0.06, -0.04, 0.06);
        heartShape.bezierCurveTo(-0.065, 0.06, -0.065, 0.035, -0.065, 0.035);
        heartShape.bezierCurveTo(-0.065, 0.02, -0.05, 0.0, 0, -0.03);
        heartShape.bezierCurveTo(0.05, 0.0, 0.065, 0.02, 0.065, 0.035);
        heartShape.bezierCurveTo(0.065, 0.035, 0.065, 0.06, 0.04, 0.06);
        heartShape.bezierCurveTo(0.02, 0.06, 0, 0.04, 0, 0.02);

        const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
            depth: 0.015,
            bevelEnabled: true,
            bevelThickness: 0.008,
            bevelSize: 0.006,
            bevelSegments: 5,
            curveSegments: 24,
        });
        heartGeo.center();
        const material = (
            this.materials.heartMat as THREE.MeshPhysicalMaterial
        ).clone();

        if (color !== undefined) {
material.color.set(color);
}

        const heart = new THREE.Mesh(heartGeo, material);
        heart.position.y = 0.17;
        heart.scale.set(1.5, 1.5, 1.5);
        heart.castShadow = true;
        topperGroup.add(heart);

        // Stick
        const stickGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.15, 8);
        const stick = new THREE.Mesh(
            stickGeo,
            new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }),
        );
        stick.position.y = 0.075;
        topperGroup.add(stick);

        return topperGroup;
    }

    createMiniBow(color?: THREE.ColorRepresentation): THREE.Group {
        const bowGroup = new THREE.Group();
        bowGroup.name = 'deco_mini_bow';

        const material = (
            this.materials.bowMat as THREE.MeshPhysicalMaterial
        ).clone();

        if (color !== undefined) {
material.color.set(color);
}

        material.sheen = 0.9;
        [-1, 1].forEach((side) => {
            const loop = new THREE.Mesh(
                new ParametricGeometry(
                    (u, v, target) => {
                        const angle = u * Math.PI * 2;
                        const width = (v - 0.5) * 0.038;
                        target.set(
                            side * (0.01 + 0.085 * Math.sin(angle / 2)),
                            0.027 +
                                0.024 * Math.sin(angle) +
                                width * Math.sin(angle * 0.5) * 0.3,
                            0.025 * Math.sin(angle) + width,
                        );
                    },
                    36,
                    8,
                ),
                material,
            );
            const tail = new THREE.Mesh(
                new ParametricGeometry(
                    (u, v, target) => {
                        const length =
                            u * (0.1 - 0.012 * (1 - Math.abs(v * 2 - 1)));
                        target.set(
                            side * (0.012 + length * 0.48) + (v - 0.5) * 0.038,
                            0.008 +
                                0.019 * (1 - u) +
                                0.005 * Math.sin(u * Math.PI * 3),
                            length,
                        );
                    },
                    24,
                    8,
                ),
                material,
            );
            loop.castShadow = tail.castShadow = true;
            bowGroup.add(loop, tail);
        });
        const knot = new THREE.Mesh(
            new THREE.SphereGeometry(0.021, 24, 16),
            material,
        );
        knot.scale.set(0.8, 0.7, 1);
        knot.position.y = 0.028;
        knot.castShadow = true;
        bowGroup.add(knot);

        return bowGroup;
    }

    createChocolateShard(): THREE.Group {
        const shardGroup = new THREE.Group();
        shardGroup.name = 'deco_choco_shard';

        // Irregular triangular shard
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.lineTo(-0.025, 0.19);
        shape.lineTo(0.012, 0.22);
        shape.lineTo(0.025, 0.198);
        shape.lineTo(0.07, 0.235);
        shape.lineTo(0.095, 0.035);
        shape.lineTo(0.07, 0);
        shape.closePath();

        const shardGeo = new THREE.ExtrudeGeometry(shape, {
            depth: 0.014,
            bevelEnabled: true,
            bevelThickness: 0.002,
            bevelSize: 0.002,
            bevelSegments: 3,
        });

        const shard = new THREE.Mesh(shardGeo, this.materials.chocoMat);
        shard.rotation.x = -0.2;
        shard.castShadow = true;
        shardGroup.add(shard);

        const drizzleMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xf3dbab,
            roughness: 0.4,
            clearcoat: 0.2,
        });

        for (let i = 0; i < 4; i++) {
            const y = 0.07 + i * 0.032;
            const curve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(0.002, y, 0.017),
                new THREE.Vector3(0.033, y + 0.014, 0.018),
                new THREE.Vector3(0.07, y + 0.021, 0.017),
            ]);
            shard.add(
                new THREE.Mesh(
                    new THREE.TubeGeometry(curve, 16, 0.002, 6, false),
                    drizzleMaterial,
                ),
            );
        }

        // Second smaller shard
        const shape2 = new THREE.Shape();
        shape2.moveTo(0, 0);
        shape2.lineTo(-0.02, 0.1);
        shape2.lineTo(0.01, 0.08);
        shape2.lineTo(0.02, 0);
        shape2.closePath();

        const shardGeo2 = new THREE.ExtrudeGeometry(shape2, {
            depth: 0.006,
            bevelEnabled: true,
            bevelThickness: 0.001,
            bevelSize: 0.001,
            bevelSegments: 1,
        });
        const shard2 = new THREE.Mesh(shardGeo2, this.materials.chocoMat);
        shard2.position.set(0.04, 0, 0.01);
        shard2.rotation.y = 0.5;
        shard2.rotation.x = -0.15;
        shard2.castShadow = true;
        shardGroup.add(shard2);

        return shardGroup;
    }

    getSingleCandySprinkle(): THREE.Mesh {
        const sprinkleGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.035, 6);
        sprinkleGeo.rotateX(Math.PI / 2);

        const colors = [0xffb7b2, 0xffdac1, 0xe2f0cb, 0xb5ead7, 0xc7ceea];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const sprinkleMat = new THREE.MeshPhysicalMaterial({
            color: randomColor,
            roughness: 0.25,
            clearcoat: 0.3,
            clearcoatRoughness: 0.4,
        });

        const sprinkle = new THREE.Mesh(sprinkleGeo, sprinkleMat);
        sprinkle.name = 'base_sprinkle_particle';

        return sprinkle;
    }
}
