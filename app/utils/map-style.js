export function applyMapStyle(map, { placeLabels = false } = {}) {
    map.setStyle('https://tiles.openfreemap.org/styles/positron', {
        transformStyle: (_, style) => ({
            ...style,
            layers: style.layers
                .filter(layer => layer.type !== 'symbol' || (placeLabels && layer['source-layer'] === 'place'))
                .map(layer => layer.type === 'fill' && layer['source-layer'] === 'water'
                    ? { ...layer, paint: { ...layer.paint, 'fill-color': '#b5dce9' } }
                    : layer),
        }),
    })
}
