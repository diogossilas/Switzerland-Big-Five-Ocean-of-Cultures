/**
 * SVG Vector Export Service
 * Handles serialization of SVG elements and triggers browser downloads.
 */
export function exportSvgElement(elementId: string, filenamePrefix: string): boolean {
  const svgElem = document.getElementById(elementId);
  if (!svgElem) return false;

  try {
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgElem);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `${filenamePrefix.toLowerCase().replace(/[^a-z0-9]/g, '-')}.svg`;

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(url);
    return true;
  } catch (err) {
    console.error('Error exporting SVG:', err);
    return false;
  }
}
