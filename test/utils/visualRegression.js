const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { PNG } = require("pngjs");
const baselineDir = path.join(__dirname, "../../screenshots/baseline");
const currentDir = path.join(__dirname, "../../screenshots/current");
const diffDir = path.join(__dirname, "../../screenshots/diff");

class VisualRegression {

    async createScreenshot(driver) {
        const screenshot = await driver.takeScreenshot();
        return Buffer.from(screenshot, "base64");
    }

    async saveBaseline(driver, testCase) {
        fs.mkdirSync(baselineDir, { recursive: true });
        const screenshot = await this.createScreenshot(driver);
        const baselinePath = path.join(baselineDir, `${testCase}.png`);

        fs.writeFileSync(baselinePath, screenshot);
    }

    async compareScreenshot(driver, testCase) {
        fs.mkdirSync(currentDir, { recursive: true });
        fs.mkdirSync(diffDir, { recursive: true });
        const screenshot = await this.createScreenshot(driver);
        const currentPath = path.join(currentDir, `${testCase}.png`);
        const baselinePath = path.join(baselineDir, `${testCase}.png`);
        const diffPath = path.join(diffDir, `${testCase}.png`);

        fs.writeFileSync(currentPath, screenshot);

        assert.ok(
            fs.existsSync(baselinePath),
            `Baseline screenshot tidak ditemukan: ${testCase}`
        );

        const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
        const current = PNG.sync.read(screenshot);

        assert.strictEqual(
            current.width,
            baseline.width,
            "Screenshot memiliki lebar berbeda"
        );

        assert.strictEqual(
            current.height,
            baseline.height,
            "Screenshot memiliki tinggi berbeda"
        );

        const diff = new PNG({
            width: baseline.width,
            height: baseline.height
        });

        const pixelmatch = (await import("pixelmatch")).default;
        const diffPixels = pixelmatch(
            baseline.data,
            current.data,
            diff.data,
            baseline.width,
            baseline.height,
            { threshold: 0.1 }
        );

        fs.writeFileSync(diffPath, PNG.sync.write(diff));

        assert.strictEqual(
            diffPixels,
            0,
            `Visual regression detected! ${diffPixels} pixels berbeda.`
        );
    }
}

module.exports = VisualRegression;
