import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { designerFont } from './designerFont';

export class CakeTopperProvider {
    materials: {
        wax: THREE.MeshPhysicalMaterial;
        flame: THREE.MeshPhysicalMaterial;
        stick: THREE.MeshPhysicalMaterial;
        goldText: THREE.MeshPhysicalMaterial;
    };

    constructor() {
        this.materials = {
            wax: new THREE.MeshPhysicalMaterial({
                color: 0xfff5e1,
                roughness: 0.6,
                metalness: 0.0,
                clearcoat: 0.3,
                clearcoatRoughness: 0.4,
                transmission: 0.06,
                thickness: 0.025,
                ior: 1.45,
            }),
            flame: new THREE.MeshPhysicalMaterial({
                color: 0xffaa33,
                emissive: 0xff6600,
                emissiveIntensity: 2.0,
                roughness: 0.1,
                metalness: 0.0,
                transmission: 0.3,
                thickness: 0.1,
                transparent: true,
                opacity: 0.9,
            }),
            stick: new THREE.MeshPhysicalMaterial({
                color: 0xe8e0d8,
                roughness: 0.7,
                metalness: 0.05,
                clearcoat: 0.1,
            }),
            goldText: new THREE.MeshPhysicalMaterial({
                color: 0xffd700,
                roughness: 0.1,
                metalness: 0.9,
                clearcoat: 0.8,
                clearcoatRoughness: 0.05,
                reflectivity: 1.0,
            }),
        };
    }

    private _createSingleCandle(
        customColor?: number | THREE.Color | null,
    ): THREE.Group {
        const group = new THREE.Group();

        const waxMat = this.materials.wax.clone();

        if (customColor != null) {
waxMat.color.set(customColor);
}

        // Candle body — slightly tapered for realism
        const waxGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.25, 32);
        const wax = new THREE.Mesh(waxGeo, waxMat);
        wax.position.y = 0.125;
        wax.castShadow = true;
        group.add(wax);

        this.addMeltedRim(group, 0.25, 0.014, waxMat);
        this.addWickAndFlame(group, new THREE.Vector3(0, 0.25, 0));

        return group;
    }

    private addMeltedRim(
        group: THREE.Group,
        height: number,
        radius: number,
        material: THREE.Material,
    ) {
        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(radius * 0.76, radius * 0.24, 10, 32),
            material,
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = height;
        group.add(rim);
        [0.6, 2.7, 4.5].forEach((angle, index) => {
            const drip = new THREE.Mesh(
                new THREE.SphereGeometry(1, 16, 12),
                material,
            );
            const length = 0.01 + index * 0.003;
            drip.scale.set(radius * 0.28, length, radius * 0.28);
            drip.position.set(
                Math.cos(angle) * radius * 0.92,
                height - length * 0.65,
                Math.sin(angle) * radius * 0.92,
            );
            group.add(drip);
        });
    }

    private addWickAndFlame(group: THREE.Group, position: THREE.Vector3) {
        const tip = new THREE.Group();
        tip.position.copy(position);
        const wickCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0, 0.012, 0),
            new THREE.Vector3(0.003, 0.021, 0),
        ]);
        const wick = new THREE.Mesh(
            new THREE.TubeGeometry(wickCurve, 10, 0.0015, 6, false),
            new THREE.MeshStandardMaterial({ color: 0x30251f, roughness: 1 }),
        );
        tip.add(wick);
        const profile = [
            new THREE.Vector2(0, 0),
            new THREE.Vector2(0.005, 0.004),
            new THREE.Vector2(0.009, 0.012),
            new THREE.Vector2(0.007, 0.024),
            new THREE.Vector2(0.003, 0.038),
            new THREE.Vector2(0, 0.049),
        ];
        const flame = new THREE.Mesh(
            new THREE.LatheGeometry(profile, 24),
            new THREE.MeshBasicMaterial({
                color: 0xffb43b,
                transparent: true,
                opacity: 0.8,
                depthWrite: false,
                toneMapped: false,
            }),
        );
        flame.position.y = 0.016;
        flame.rotation.z = -0.12;
        const core = new THREE.Mesh(
            new THREE.SphereGeometry(1, 16, 12),
            new THREE.MeshBasicMaterial({ color: 0xfff5c5, toneMapped: false }),
        );
        core.scale.set(0.0045, 0.013, 0.0045);
        core.position.y = 0.013;
        flame.add(core);
        tip.add(flame);
        group.add(tip);
    }

    createSpiralCandle(
        color: THREE.ColorRepresentation = 0xffb7b2,
    ): THREE.Group {
        const group = new THREE.Group();
        group.name = 'topper_spiral_candle';
        const height = 0.36;
        const material = this.materials.wax.clone();
        material.color.set(color);
        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.016, 0.02, height, 40),
            material,
        );
        body.position.y = height / 2;
        body.castShadow = true;
        group.add(body);

        const spiralPoints = Array.from({ length: 201 }, (_, i) => {
            const t = i / 200;
            const angle = t * Math.PI * 2 * 5.5;
            const radius = THREE.MathUtils.lerp(0.02, 0.016, t);

            return new THREE.Vector3(
                Math.cos(angle) * radius,
                0.006 + t * (height - 0.012),
                Math.sin(angle) * radius,
            );
        });
        const stripe = new THREE.Mesh(
            new THREE.TubeGeometry(
                new THREE.CatmullRomCurve3(spiralPoints),
                240,
                0.004,
                8,
                false,
            ),
            this.materials.wax,
        );
        stripe.castShadow = true;
        group.add(stripe);
        this.addMeltedRim(group, height, 0.016, material);
        this.addWickAndFlame(group, new THREE.Vector3(0, height, 0));

        return group;
    }

    createNumberCandle(
        digit: number,
        color: THREE.ColorRepresentation = 0xffb7b2,
    ): THREE.Group {
        const number =
            Number.isInteger(digit) && digit >= 0 && digit <= 9 ? digit : 0;
        const group = new THREE.Group();
        group.name = 'topper_number_candle';
        const geometry = new TextGeometry(String(number), {
            font: designerFont,
            size: 0.25,
            depth: 0.035,
            curveSegments: 24,
            bevelEnabled: true,
            bevelThickness: 0.005,
            bevelSize: 0.004,
            bevelSegments: 4,
        });
        geometry.center();
        geometry.computeBoundingBox();
        const box = geometry.boundingBox!;
        const centerY = 0.055 - box.min.y;
        const body = new THREE.Mesh(geometry, this.materials.wax);
        body.position.y = centerY;
        body.castShadow = true;
        group.add(body);

        const colorMaterial = this.materials.wax.clone();
        colorMaterial.color.set(color);
        const face = new THREE.Mesh(geometry, colorMaterial);
        face.scale.set(0.87, 0.91, 0.16);
        face.position.set(0, centerY, box.max.z);
        group.add(face);

        const pick = new THREE.Mesh(
            new THREE.CylinderGeometry(0.005, 0.003, 0.08, 12),
            this.materials.stick,
        );
        pick.position.y = 0.032;
        group.add(pick);

        // Attach the wick to the glyph's highest stroke, including off-center digits.
        const positions = geometry.getAttribute('position');
        let topX = 0;
        let topCount = 0;

        for (let i = 0; i < positions.count; i++) {
            if (positions.getY(i) >= box.max.y - 0.001) {
                topX += positions.getX(i);
                topCount++;
            }
        }

        this.addWickAndFlame(
            group,
            new THREE.Vector3(
                topCount ? topX / topCount : 0,
                centerY + box.max.y,
                0,
            ),
        );
        group.userData.digit = number;

        return group;
    }

    createCandleSet(
        count: number = 1,
        customColor?: number | THREE.Color | null,
    ): THREE.Group {
        const group = new THREE.Group();
        group.name = 'topper_candles';

        if (count === 1) {
            const candle = this._createSingleCandle(customColor);
            group.add(candle);
        } else {
            const radius = count > 3 ? 0.08 : 0.05;

            for (let i = 0; i < count; i++) {
                const candle = this._createSingleCandle(customColor);
                const angle = (i / count) * Math.PI * 2;
                candle.position.set(
                    Math.cos(angle) * radius,
                    0,
                    Math.sin(angle) * radius,
                );

                candle.rotation.z = (Math.random() - 0.5) * 0.08;
                candle.rotation.x = (Math.random() - 0.5) * 0.08;
                group.add(candle);
            }
        }

        return group;
    }

    createLoveTopper(customColor?: number | THREE.Color | null): THREE.Group {
        const group = new THREE.Group();
        group.name = 'topper_love';

        const textMat = this.materials.goldText.clone();

        if (customColor) {
textMat.color.set(customColor);
}

        const plaqueShape = new THREE.Shape();
        plaqueShape.moveTo(-0.3, 0);
        plaqueShape.lineTo(0.3, 0);
        plaqueShape.quadraticCurveTo(0.4, 0, 0.4, 0.1);
        plaqueShape.lineTo(0.4, 0.2);
        plaqueShape.quadraticCurveTo(0.4, 0.3, 0.3, 0.3);
        plaqueShape.lineTo(-0.3, 0.3);
        plaqueShape.quadraticCurveTo(-0.4, 0.3, -0.4, 0.2);
        plaqueShape.lineTo(-0.4, 0.1);
        plaqueShape.quadraticCurveTo(-0.4, 0, -0.3, 0);

        const extrudeSettings = {
            depth: 0.015,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 1,
            bevelSize: 0.006,
            bevelThickness: 0.006,
        };
        const plaqueGeo = new THREE.ExtrudeGeometry(
            plaqueShape,
            extrudeSettings,
        );
        plaqueGeo.center();

        const plaque = new THREE.Mesh(plaqueGeo, textMat);
        plaque.position.y = 0.3;
        plaque.castShadow = true;
        group.add(plaque);

        // Sticks
        const stickGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.25, 8);

        const stick1 = new THREE.Mesh(stickGeo, this.materials.stick);
        stick1.position.set(-0.2, 0.1, 0);

        const stick2 = new THREE.Mesh(stickGeo, this.materials.stick);
        stick2.position.set(0.2, 0.1, 0);

        group.add(stick1, stick2);

        return group;
    }
}
