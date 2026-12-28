class ColorService {
   // devolve cores ao acaso, sempre diferentes entre si, sem depender de outros sites
   getColors(numberOfColors) {
      const firstHue = Math.random() * 360;
      const colors = [];

      for (let i = 0; i < numberOfColors; i++) {
         const hue = (firstHue + (i * 360) / numberOfColors) % 360;
         const saturation = 0.65 + Math.random() * 0.3;
         const lightness = 0.45 + Math.random() * 0.2;

         colors.push({ hex: this.convertHSLToHex(hue, saturation, lightness) });
      }

      return colors;
   }

   convertHSLToHex(hue, saturation, lightness) {
      const amplitude = saturation * Math.min(lightness, 1 - lightness);

      return [0, 8, 4].map(offset => {
         const k = (offset + hue / 30) % 12;
         const channel = lightness - amplitude * Math.max(-1, Math.min(k - 3, 9 - k, 1));
         return Math.round(channel * 255).toString(16).padStart(2, "0");
      }).join("");
   }
}

export default ColorService